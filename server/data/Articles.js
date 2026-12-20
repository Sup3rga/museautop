let {Pdo} = require('../utils/Connect'),
    Channel = require('../utils/Channel'),
    Filter = require('../utils/Filter'),
    Pictures = require('./Pictures'),
    Data = require('./Data'),
    Manager = require('./Manager'),
    Category = require('./Category'),
    AkaDatetime = require('../utils/AkaDatetime'),
    code = require('../utils/ResponseCode'),
    {set} = require('../utils/procedures'),
    Sys = require('./Sys');
const SponsoredData = require("./SponsoredData");
const {slugNormalizer} = require("../utils/procedures");
const {rand} = require("../utils/procedures");

class ArticleImage extends Data{
    constructor() {
        super();
        this.id = 0;
        this.article = 0;
        this.picture = 0;
        this.path = null;
    }

    async save(){
        try{
            await Pdo.prepare("insert into articles_pictures(img,article) values(:img, :art)")
                .execute({img: this.picture, art: this.article});
        }catch (e){
            return Channel.logError(e).message({code: code.INTERNAL});
        }
        return Channel.message({code: code.SUCCESS});
    }

    async data(){
        return Filter.object(this, ['id', 'path', 'article', 'picture']);
    }

    async detach(){
        try{
            await Pdo.prepare("delete from articles_pictures where id=:id").execute({id: this.id});
        }catch (e) {
            Channel.logError(e);
        }
    }

    async delete(){
        if(!this.id){
            return false;
        }
        try{
            const pic = Pictures.getById(this.picture);
            await Pdo.prepare("delete from articles_pictures where id=:id").execute({id: this.id});
            if(pic) {
                pic.delete();
            }
        }catch (e) {
            Channel.logError(e);
            return false;
        }
        return true;
    }

    hydrate(data) {
        this.id = data.id;
        this.article = data.article;
        this.picture = data.img;
        this.path = data.path;
        return this;
    }

    static async getByPath(path, nullValue = true){
        let res = null;
        const img = await Pictures.getByPath(path);
        if(img){
            try {
                const req = await Pdo.prepare("select distinct a.*, p.path from articles_pictures a, pictures p where a.img=:img and p.id = a.img")
                    .execute({img : img.id});
                if(req.rowCount){
                    res = new ArticleImage().hydrate(req.fetch());
                }
            }catch (e) {
                Channel.logError(e);
            }
        }
        return nullValue ? res : res ? res : new ArticleImage();
    }

    static async getById(id){
        let res = null;
        try {
            const req = await Pdo.prepare("select distinct a.*, p.path from articles_pictures a, pictures p where a.id=:id and p.id = a.img")
                .execute({id});
            if(req.rowCount){
                res = new ArticleImage().hydrate(req.fetch());
            }
        }catch (e) {
            Channel.logError(e);
        }
        return res;
    }

    static async fetchAll(id){
        const list = [];
        try{
            const req = await Pdo.prepare("select distinct a.*, p.path from articles_pictures a, pictures p where a.article=:id and a.img = p.id")
                .execute({id});
            if(req.rowCount){
                let data;
                while(data = req.fetch()){
                    list.push(new ArticleImage().hydrate(data));
                }
            }
        }catch (e) {
            Channel.logError(e);
        }
        return list;
    }

    static async deleteOld(id){
        const list = await ArticleImage.fetchAll(id);
        for(let i in list){
            list[i].delete();
        }
        return ArticleImage;
    }

    static async setNew(id, cmid, list){
        try{
            let pic = null, result, artpic;
            for(let i in list){
                pic = new Pictures();
                pic.path = list[i];
                pic.createdAt = AkaDatetime.now();
                pic.createdBy = cmid;
                result = await pic.save();
                if(!result.error){
                    pic = await Pictures.getLast(pic);
                    if(pic){
                        artpic = new ArticleImage();
                        artpic.picture = pic.id;
                        artpic.article = id;
                        await artpic.save();
                    }
                }
            }
        }catch (e){
            Channel.logError(e);
        }
        return ArticleImage;
    }
}

// Ranks published articles of the same branch: related first, boosted by freshness
// and popularity, so the list is still filled when nothing is related.
const SIMILARS_QUERY = `
    select b.* from articles a
    join articles b on b.id != a.id and b.branch = a.branch and b.post_on <= NOW()
    left join interaction i on i.id = b.stats
    left join (
        select id, sum(if(find_in_set('likes', stats), 3, 1)) as score
        from interaction_registry group by id
    ) r on r.id = b.stats
    where a.id = :id
    order by
        if(b.category = a.category, 3, 0)
        + if(LOWER(b.theme) REGEXP :themes, 4, 0)
        + if(b.post_on >= NOW() - interval 30 day, 2, 0)
        + if(b.post_on >= NOW() - interval 90 day, 1, 0)
        + least(ln(1 + coalesce(r.score, 0) + coalesce(i.visites, 0)), 4) desc,
        b.post_on desc
    limit 4
`;

class Articles extends SponsoredData{
    static list = [];

    constructor() {
        super();
        this.id = 0;
        this.title = null;
        this.caption = null;
        this.content = null;
        this.createdAt = null;
        this.createdBy = null;
        this.modifiedAt = null;
        this.modifiedBy = null;
        this.theme = null;
        this.resume = null;
        this.slug = null;
        this.duration = 0;
        this.table = "articles";
        this.pictures = [];
        this.category = 0;
        this.branch = 0;
        this.published = false;
        this.postOn = null;
        this.sponsoredUntil = null;
    }

    async data(_public = false){
        const data = Filter.object(this, [
           'id', 'title', 'caption','content',
           'createdBy', 'stats',
           'category', 'branch', 'postOn', 'resume', 'theme', 'duration', 'slug',
            ...(_public ? [] : ['modifiedAt','modifiedBy','published','createdAt','sponsoredUntil'])
        ]);
        const sys_pref = await Sys.getAll(data.branch);
        if(data.caption) {
            data.caption = await (await ArticleImage.getById(data.caption))?.data();
            data.caption = data.caption?.path ?? null;
        }
        data.stats = await (await this.getStats()).data(_public);
        if(_public){
            if(!sys_pref?.likesVisible ||  (sys_pref.likesVisibleWithCondition && data.stats.likes < sys_pref?.likesVisibilitylimit) ){
                delete data.stats.likes;
            }
            if(!sys_pref?.readingVisible ||  (sys_pref.readingVisibleWithCondition && data.stats.views < sys_pref?.readingVisibilitylimit) ){
                delete data.stats.views;
            }
        }
        if(_public && !sys_pref?.authorVisible){
            delete data.createdBy;
        }
        else {
            data.createdBy = await (await Manager.fetchById(data.createdBy)).data(true, false, true);
        }
        if(!_public) {
            data.modifiedBy = await (await Manager.fetchById(data.modifiedBy)).data(true, false, true);
        }
        data.category = await (await Category.getById(data.category)).data();
        data.category = Filter.object(data.category, ['id', 'name', 'sector']);
        return data;
    }

    async save(){
        // console.log('[This]',this);
        if(!Filter.contains(this, [
            'title','content','createdAt','createdBy','branch', 'postOn','category', 'theme', 'resume', 'duration'
        ], [null, 0, ''])){
            return Channel.message({code: code.INVALID});
        }
        if(this.id && !Filter.contains(this, ['modifiedBy', 'modifiedAt'])){
            return Channel.message({code: code.INVALID});
        }
        //article
        let article = this;
        try{
            //Insertion
            if(!this.id){
                await Pdo.prepare(`
                    insert into articles (
                      title,content,created_at,created_by,modified_at,modified_by,
                      category,branch,post_on, theme, resume, duration, slug
                    )
                    values(:p1,:p3,:p4,:p5,:p4,:p5,:p6,:p7,:p8, :p9, :p10, :p11, :p12)
                `)
                .execute({
                    p1: this.title,
                    p3: this.content,
                    p4: new AkaDatetime(this.createdAt).getDateTime(),
                    p5: this.createdBy,
                    p6: this.category,
                    p7: this.branch,
                    p8: new AkaDatetime(this.postOn).getDateTime(),
                    p9: this.theme,
                    p10: this.resume,
                    p11: this.duration,
                    p12: await this.createSlug()
                });
                article = await Articles.getLast(this);
            }
            else {
                //Update
                await Pdo.prepare(`
                    update articles
                    set title       = :p1,
                        content     = :p3,
                        modified_by = :p5,
                        modified_at = :p4,
                        category    = :p6,
                        post_on = :p9,
                        theme = :p10,
                        resume = :p11,
                        duration = :p12,
                        slug = :p13
                    where id = :p7
                      and branch = :p8
                `)
                .execute({
                    p1: this.title,
                    p3: this.content,
                    p4: new AkaDatetime(this.createdAt).getDateTime(),
                    p5: this.createdBy,
                    p6: this.category,
                    p7: this.id,
                    p8: this.branch,
                    p9: this.postOn,
                    p10: this.theme,
                    p11: this.resume,
                    p12: this.duration,
                    p13: this.slug
                });
            }
        }catch (e){
            return Channel.logError(e).message({code: code.INTERNAL});
        }
        //We get the ressource list data
        const list = await ArticleImage.fetchAll(article.id);
        //Images removed from the content are detached; the files stay, they may be used elsewhere
        for(let picture of list){
            if(this.pictures.indexOf(picture.path) < 0){
                await picture.detach();
            }
        }
        let new_pict = [...this.pictures];
        for(let picture of list){
            if(new_pict.indexOf(picture.path) >= 0){
                new_pict = new_pict.filter((e)=> e != picture.path);
            }
        }
        if(new_pict.length) {
            //We update the ressource list
            await ArticleImage.setNew(article.id, article[!this.id ? 'createdBy' : 'modifiedBy'], new_pict);
        }
        if(this.caption && !/^[0-9]+$/.test(this.caption)) {
            let captionId = null;
            // fetched again: `list` predates the images linked just above
            const linked = await ArticleImage.fetchAll(article.id);
            for (let img of linked) {
                if (img.path === this.caption) {
                    captionId = img.id;
                }
            }
            console.log('[After]', this.pictures, linked, this.caption, captionId);
            this.caption = captionId;
            //Then we update the current Caption
            try {
                await Pdo.prepare('update articles set caption=:p1 where id=:p2')
                    .execute({
                        p1: captionId,
                        p2: article.id
                    });
            } catch (e) {
                Channel.logError(e);
            }
        }
        return Channel.message({error: false, code: code.SUCCESS});
    }

    async delete(){
        if(!this.id){
            return Channel.message({code: code.INVALID});
        }
        try {
            await Pdo.prepare("delete from articles where id=:id")
                .execute({id: this.id});
        }catch(e){
            return Channel.logError(e).message({code: code.INTERNAL});
        }
        return Channel.message({error: false, code: code.SUCCESS});
    }

    async updateStats(metadata, value){
        try{
            await Pdo.prepare(`
                update articles set ${metadata}=:p1 where id=:p2
            `).execute({
                p1: value,
                p2: this.id
            });
            return Channel.message({
                error: false,
                code: code.SUCCESS
            });
        }catch (e){
            return Channel.logError(e).message({code: code.INTERNAL});
        }
    }

    static async getReadStats(id){
        const article = await Articles.getById(id);
        console.log("{READ>>>");
        if(article != null) return (await article.data())["reading"];
        return 0;
    }

    async like(){
        const req = await this.updateStats('likes', this.likes+1);
        if(!req.error){
            this.likes++;
        }
        return req;
    }

    async dislike(){
        const req = await this.updateStats('dislikes', this.likes+1);
        if(!req.error){
            this.dislikes++;
        }
        return req;
    }

    async sponsorUntil(date){
        date = new AkaDatetime(date);
        if(!this.id) return Channel.message({code: code.INVALID});
        try{
            await Pdo.prepare("update articles set sponsored_until=:p1 where id=:p2")
                .execute({p1: date.getDateTime(), p2: this.id});
        }catch (e){
            return Channel.logError(e).message({code: code.INTERNAL});
        }
        return Channel.message({code: code.SUCCESS, error: false});
    }

    hydrate(data){
        this.id = data.id;
        this.title = data.title;
        this.content = data.content;
        this.caption = data.caption;
        this.createdBy = data.created_by;
        this.createdAt = new AkaDatetime(data.created_at).getDateTime();
        this.modifiedAt = new AkaDatetime(data.modified_at).getDateTime();
        this.modifiedBy = data.modified_by;
        this.category = data.category;
        this.branch = data.branch;
        this.stats = data.stats;
        this.theme = data.theme;
        this.resume = data.resume;
        this.duration = data.duration;
        this.slug = data.slug;
        const postDate = new AkaDatetime(data.post_on);
        this.postOn = postDate.getDateTime();
        this.published = postDate.isLessThan(new AkaDatetime());
        this.sponsoredUntil = !data.sponsored_until ? null : new AkaDatetime(data.sponsored_until).getDateTime();
        return this;
    }

    static async getLast(src = null, limit = 1, _public = true){
        let article = limit > 1 ? [] : null,
            queue = "",
            arg = {limit};
        if(src){
            queue = 'where created_by=:p1 and created_at=:p2';
            arg = {p1: src.createdBy, p2: new AkaDatetime(src.createdAt).getDateTime(), limit};
        }
        if(_public){
            // queue = (src ? " and" : "where") + " published=1"
        }
        try{
            const req = await Pdo.prepare("select * from articles "+queue+" order by id desc LIMIT :limit")
                .execute(arg);
            if(req.rowCount){
                if(limit == 1) {
                    article = new Articles().hydrate(req.fetch());
                }
                else{
                    let data;
                    while(data = req.fetch()){
                        article.push(new Articles().hydrate(data));
                    }
                }
            }
        }catch(e){
            Channel.logError(e);
        }
        return article;
    }

    static async getCount(){
        try{
            const req = await Pdo.prepare("select count(*) as total from articles").execute();
            if(req.rowCount){
                return req.fetch().total * 1;
            }
        }catch (e) {
            Channel.logError(e);
        }
        return 0;
    }

    static async getThemes(){
        const counts = new Map();
        try{
            const req = await Pdo.prepare("select theme from articles").execute();
            if(req.rowCount){
                let data;
                while(data = req.fetch()){
                    const themes = new Set((data.theme || '').split(/ *, */).filter(Boolean));
                    themes.forEach((name) => counts.set(name, (counts.get(name) || 0) + 1));
                }
            }
        }catch (e) {
            Channel.logError(e);
        }
        return Array.from(counts, ([name, count]) => ({name, count}));
    }

    getThemePattern(){
        const themes = (this.theme || '').toLowerCase().split(',')
            .map((theme) => theme.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .filter(Boolean);
        // (?!) never matches: an article without theme shares none
        return themes.length ? `(^|,) *(${themes.join('|')}) *($|,)` : '(?!)';
    }

    async getSimilars(){
        const list = [];
        try{
            const req = await Pdo.prepare(SIMILARS_QUERY)
                .execute({id: this.id, themes: this.getThemePattern()});
            if(req.rowCount){
                let data;
                while(data = req.fetch()){
                    list.push(new Articles().hydrate(data));
                }
            }
        }catch (e) {
            Channel.logError(e);
        }
        return list;
    }

    static async getByThemes(theme){
        return []; //TODO: implements fetching for request by theme
    }

    static async getBySlug(slug){
        let article = null;
        try{
            const req = await Pdo.prepare("select * from articles where slug=:slug")
                .execute({slug});
            if(req.rowCount){
                article = new Articles().hydrate(req.fetch());
            }
        }catch(e){
            Channel.logError(e);
        }
        return article;
    }

    static async slugExists(slug){
        return (await Articles.getBySlug(slug)) != null;
    }

    async createSlug(){
        const baseSlug = slugNormalizer(this.title);
        let slug= baseSlug;
        let existed = false;
        do{
            if(await Articles.slugExists(slug)){
                slug = baseSlug + '-' + rand(10,600);
                existed = true;
            }
            else{
                existed = false;
            }
        }while(existed);
        this.slug = slug;
        return slug;
    }

    static async getById(id){
        let article = null;
        try{
            const req = await Pdo.prepare("select * from articles where id=:id")
                .execute({id});
            if(req.rowCount){
                article = new Articles().hydrate(req.fetch());
            }
        }catch(e){
            Channel.logError(e);
        }
        return article;
    }

    static async fetchAll(branch = 0, dataOnly = true, sponsored = false, _public = false){
        let result = [];
        try {
            const req = await Pdo.prepare("select * from articles where branch=:branch order by id desc")
                .execute({branch});
            let data, res;
            while(data = req.fetch()){
                res = new Articles().hydrate(data);
                if(dataOnly){
                    res = await res.data(_public);
                }
                if(
                    !sponsored ||
                    (sponsored && new AkaDatetime(res.sponsoredUntil).isMoreThan(new AkaDatetime()))
                ) {
                    result.push(res);
                }
            }
        }catch(e){
            Channel.logError(e);
        }
        return result;
    }

    static async getSponsored(branch, dataOnly = true, forPublic = false){
        return super.getSponsored(
            Articles,
            'articles',
            set(await Sys.get("sponsoredArticleMinQty"+branch), 5) * 1,
            branch,
            dataOnly,
            forPublic
        );
    }
}

module.exports = Articles;