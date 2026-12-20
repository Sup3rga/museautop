let {Pdo} = require('../utils/Connect'),
    Channel = require('../utils/Channel'),
    AkaDatetime = require('../utils/AkaDatetime'),
    Sys = require('./Sys');

const PAGE_SIZE = 10;
const MAX_WORDS = 6;

const FROM_QUERY = `
    from articles a
    left join category c on c.id = a.category
    left join manager m on m.id = a.created_by
`;

// Only what the archive cards display: never the content.
const CARD_QUERY = `
    select a.id, a.title, a.slug, a.resume, a.theme, a.duration, a.post_on,
        c.name as category_name, m.firstname, m.lastname, p.path as caption_path
    ${FROM_QUERY}
    left join articles_pictures ap on ap.id = a.caption
    left join pictures p on p.id = ap.img
`;

function toContainsPattern(word){
    return '%' + word.replace(/[\\%_]/g, '\\$&') + '%';
}

function toThemePattern(theme){
    const literal = theme.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return `(^|,) *(${literal}) *($|,)`;
}

function buildFilter(branch, query, theme, authorVisible){
    const conditions = ['a.branch = :branch'];
    const params = {branch};
    const columns = ['a.title', 'a.resume', 'a.theme', 'c.name'];
    if(authorVisible){
        columns.push("concat(m.firstname, ' ', m.lastname)");
    }
    query.split(/\s+/).filter(Boolean).slice(0, MAX_WORDS).forEach((word, index) => {
        params['word' + index] = toContainsPattern(word);
        const matches = columns.map((column) => `${column} like :word${index}`);
        conditions.push(`(${matches.join(' or ')})`);
    });
    if(theme){
        params.theme = toThemePattern(theme);
        conditions.push('a.theme REGEXP :theme');
    }
    return {where: ' where ' + conditions.join(' and '), params};
}

function toCard(row, authorVisible){
    const card = {
        id: row.id,
        title: row.title,
        slug: row.slug,
        resume: row.resume,
        theme: row.theme,
        duration: row.duration,
        postOn: new AkaDatetime(row.post_on).getDateTime(),
        caption: row.caption_path ?? null,
        category: {name: row.category_name ?? ''}
    };
    if(authorVisible){
        card.createdBy = {firstname: row.firstname, lastname: row.lastname};
    }
    return card;
}

class ArticleArchive{
    static async getPage({branch = 1, query = '', theme = '', offset = 0}){
        const sys_pref = await Sys.getAll(branch);
        const authorVisible = Boolean(sys_pref?.authorVisible);
        const {where, params} = buildFilter(branch, query, theme, authorVisible);

        const count = await Pdo.prepare('select count(*) as total ' + FROM_QUERY + where)
            .execute(params);
        const total = count.rowCount ? Number(count.fetch().total) : 0;

        const req = await Pdo.prepare(CARD_QUERY + where + ' order by a.id desc limit :limit offset :offset')
            .execute({...params, limit: PAGE_SIZE, offset});
        const articles = [];
        let row;
        while(row = req.fetch()){
            articles.push(toCard(row, authorVisible));
        }
        return {articles, total};
    }

    static async getPageOrEmpty(filter){
        try{
            return await ArticleArchive.getPage(filter);
        }catch (e) {
            Channel.logError(e);
        }
        return {articles: [], total: 0};
    }
}

module.exports = ArticleArchive;
