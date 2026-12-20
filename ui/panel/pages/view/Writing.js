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
import {ArticlePreview} from "../../components/ArticleThumbnail";
import Filter from "../../utils/Filter";
import AlertableComponent from "./AlertableComponent";
import Events from "../../utils/Events";
import Link from "next/link";

export default class Writing extends AlertableComponent{

    constructor(props) {
        super(props);
        this.state = {
            ...super.getState(),
            currentCategory: 0,
            categories: {},
            articles: [],
            draft: 0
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

    render() {
        if(this.block = this.blockRender()) return this.block;
        let nbr = 0,
            empty = (<EmptyView
                text="Liste des articles vide !"
                icon={<Icon icon="newspaper"/>}
            />);
        return (
            <div className="flex flex-col ui-size-fluid ui-fluid-height presentation">
                <div className="ui-container ui-size-fluid ui-unwrap grid-filter ui-vertical-center p-4!">
                    <div className="ui-element field-group ui-size-7 ui-sm-size-4 ui-md-size-3">
                        <Writing.RenderSelect
                            className="ui-element ui-size-fluid field"
                            label = "Catégorie"
                            value = {this.state.currentCategory}
                            list = {this.state.categories}
                            onChange={(e)=>{
                                this.setState(state=>{ return {...state, currentCategory: e.target.value} });
                            }}
                        />
                    </div>
                    {
                        !this.state.draft ? null:
                        <Link href={"./writing/draft"}>
                            <AdminButton color="warning">
                                Brouillons ({this.state.draft})
                            </AdminButton>
                        </Link>
                    }
                </div>
                <div className="block flex-[1] overflow-y-auto article-list">
                    <div className={"w-full flex flex-col"}>
                        {
                            !this.state.articles.length ?
                                empty
                                :
                                this.state.articles.map((data, index)=>{
                                    let props = Filter.object(data, [
                                        'title','caption','category', 'stats', 'createdBy', 'modifiedBy', 'id', 'slug'
                                    ]);
                                    if(this.state.currentCategory == 0 || props.category.id == this.state.currentCategory) {
                                        if (props.modifiedBy.id === props.createdBy.id) {
                                            props.modifiedBy = null;
                                        }
                                        nbr++;
                                        return <ArticlePreview
                                            key={index}
                                            adminMod={true}
                                            skeleton={!('id' in data)}
                                            {...props}
                                        />
                                    }
                                })
                        }
                        {
                            nbr ? null: empty
                        }
                    </div>
                </div>
                <AdminFab label="Créer" actions={this.getFabActions()}/>
            </div>
        );
    }
}