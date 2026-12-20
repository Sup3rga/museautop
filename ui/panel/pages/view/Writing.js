"use client";
import React,{Component} from "react";
import {Icon} from "../../components/Header";
import {AdminButton} from "../../../../components/admin/controls/admin-button";
import {AdminComboBox} from "../../../../components/admin/controls/admin-combobox";
import {AdminFab} from "../../../../components/admin/controls/admin-fab";
import {AdminSelect} from "../../../../components/admin/controls/admin-select";
import {AdminTextField} from "../../../../components/admin/controls/admin-text-field";
import Route from "../../utils/Route";
import BlankLoader, {EmptyView} from "../widget/BlankLoader";
import Main from "../Main";
import Management from "../../utils/Management";
import {ArticleCard} from "../../components/ArticleCard";
import {ChevronLeft, ChevronRight, Search} from "lucide-react";
import AlertableComponent from "./AlertableComponent";
import Events from "../../utils/Events";
import Link from "next/link";

const PAGE_SIZE = 12;

function normalize(text = '') {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export default class Writing extends AlertableComponent{

    constructor(props) {
        super(props);
        this.state = {
            ...super.getState(),
            currentCategory: 0,
            categories: {},
            articles: [],
            draft: 0,
            search: '',
            page: 1
        }
    }

    reload() {
        Management.getWritingDatas().then(data => {
            let r = {
                0: 'Toutes les catégories'
            };
            let {categories = {}, articles = []} = data;
            for(let i in categories){
                r[categories[i].id] = categories[i].name;
            }
            this.changeState({
                loading: false,
                categories: r,
                articles: articles
            });
        }).catch(this.setReloadable.bind(this));
        this.changeState({
            draft: Management.getDraft().length
        })
    }

    componentDidMount() {
        super.componentDidMount();
        if(!Management.isGranted(1)){
            return this.banForPrivilege();
        }
        this.reload();
        Events.on("article-data-update", ()=>{
            this.changeState({
                articles: Management.data.articles[Main.branch]
            });
        }, this);
    }

    static RenderSelect(props){
        return <AdminSelect {...props}/>;
    }

    static TextField(props){
        return <AdminTextField {...props}/>;
    }

    static AutoCompletion(props){
        return <AdminComboBox {...props}/>;
    }

    getFabActions(){
        const actions = [{
            label: "Nouvel article",
            icon: <Icon icon="feather"/>,
            onClick: ()=>location.href = './writing/new'
        }];
        if(Management.isGranted(4)){
            actions.push({
                label: "Catégorie",
                icon: <Icon icon="layer-group"/>,
                onClick: ()=>location.href = './writing/category'
            });
        }
        return actions;
    }

    getFilteredArticles(){
        const {articles, currentCategory, search} = this.state;
        const query = normalize(search.trim());
        return articles.filter(article => {
            const inCategory = currentCategory == 0 || article.category?.id == currentCategory;
            if(!query) return inCategory;
            const author = `${article.createdBy?.firstname} ${article.createdBy?.lastname}`;
            return inCategory && normalize(`${article.title} ${author}`).includes(query);
        });
    }

    renderToolbar(){
        return (
            <div className="flex flex-wrap items-end gap-3">
                <AdminTextField
                    className="w-full sm:w-80"
                    label="Rechercher"
                    placeholder="Titre ou auteur"
                    startIcon={<Search aria-hidden className="size-4 text-[#5b6075]"/>}
                    value={this.state.search}
                    onChange={(e)=>this.setState({search: e.target.value, page: 1})}
                />
                <div className="w-full sm:w-64">
                    <Writing.RenderSelect
                        label="Catégorie"
                        value={this.state.currentCategory}
                        list={this.state.categories}
                        onChange={(e)=>this.setState({currentCategory: e.target.value, page: 1})}
                    />
                </div>
                {this.renderDraftLink()}
            </div>
        );
    }

    renderDraftLink(){
        if(!this.state.draft) return null;
        return (
            <Link href="./writing/draft" className="sm:ml-auto">
                <AdminButton color="warning">
                    Brouillons ({this.state.draft})
                </AdminButton>
            </Link>
        );
    }

    renderEmpty(){
        const text = this.state.articles.length
            ? "Aucun article trouvé. Modifiez la recherche ou la catégorie."
            : "Aucun article pour l'instant. Créez-en un avec le bouton Créer.";
        return <EmptyView text={text} icon={<Icon icon="newspaper"/>}/>;
    }

    renderGrid(articles){
        if(!articles.length) return this.renderEmpty();
        return (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {articles.map((article, index)=>(
                    <ArticleCard key={article.id ?? index} article={article}/>
                ))}
            </div>
        );
    }

    renderPagination(page, pageCount, total){
        if(!total) return null;
        return (
            <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-2 pr-20">
                <span className="text-xs text-[#5b6075]">{total} article{total > 1 ? 's' : ''}</span>
                <div className="flex items-center gap-2">
                    <AdminButton variant="outlined" disabled={page <= 1}
                        startIcon={<ChevronLeft aria-hidden className="size-4"/>}
                        onClick={()=>this.setState({page: page - 1})}>
                        Précédent
                    </AdminButton>
                    <span aria-live="polite" className="text-sm font-semibold">{page} / {pageCount}</span>
                    <AdminButton variant="outlined" disabled={page >= pageCount}
                        endIcon={<ChevronRight aria-hidden className="size-4"/>}
                        onClick={()=>this.setState({page: page + 1})}>
                        Suivant
                    </AdminButton>
                </div>
            </nav>
        );
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        const filtered = this.getFilteredArticles();
        const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        const page = Math.min(this.state.page, pageCount);
        const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
        return (
            <div className="flex h-full w-full flex-col gap-3 p-3 md:p-4">
                {this.renderToolbar()}
                <div key={page} className="min-h-0 flex-1 overflow-y-auto">
                    {this.renderGrid(visible)}
                </div>
                {this.renderPagination(page, pageCount, filtered.length)}
                <AdminFab label="Créer" actions={this.getFabActions()}/>
            </div>
        );
    }
}
