"use client";
import React from 'react';
import BlankLoader, {EmptyView} from "../widget/BlankLoader";
import {Icon} from "../../components/Header";
import Management from "../../utils/Management";
import {AdminButton} from "../../../../components/admin/controls/admin-button";
import Route from "../../utils/Route";
import AlertableComponent from "./AlertableComponent";
import Events from "../../utils/Events";
import Link from "next/link";
import Ressources from "@/ui/panel/utils/Ressources";

class Draft extends React.Component{
    render() {
        const {
            title, category = null, lastModified=null, onDelete=null, id,
        } = this.props;
        return (
            <div className="ui-container ui-size-fluid draft-item" >
                <div className="ui-container ui-size-fluid title">
                    {title}
                </div>
                {
                    !category ? null:
                    <div className="ui-container ui-size-fluid category">
                        {Management.getCategoryName('writing', category)}
                    </div>
                }
                {
                    !lastModified ? null:
                        <div className="ui-container ui-size-fluid date">
                            Dernière modification : {lastModified}
                        </div>
                }
                <div className="ui-container ui-size-fluid actions">
                    <AdminButton
                        variant="text"
                        color="error"
                        startIcon={<Icon icon="trash"/>}
                        onClick={()=>{
                            if(onDelete){
                                onDelete(id);
                            }
                        }}
                    >
                        Supprimer
                    </AdminButton>
                    <Link href={Ressources.setupRef("/writing/new/dft-"+id)}>
                        <AdminButton
                            variant="text"
                            startIcon={<Icon icon="pen"/>}
                        >
                            Continuer
                        </AdminButton>
                    </Link>
                </div>
            </div>
        );
    }
}

export default class ArticlesDraft extends AlertableComponent{

    constructor(props) {
        super(props);
        this.state = {
            ...super.getState(),
            list: [],
            loading: true
        };
    }

    reload(){
        const list = Management.getDraft();
        this.setState({
            list,
            loading: false
        });
    }

    componentDidMount() {
        super.componentDidMount();
        if(!Management.isGranted(300)){
            return this.banForPrivilege();
        }
        this.reload();
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        return (
            <div className="ui-element ui-size-fluid ui-fluid-height ui-scroll-y article-list">
                {
                    !this.state.list.length ?
                        (
                            <EmptyView
                                text="Aucun brouillon n'a été entamé !"
                                icon={<Icon icon="clipboard"/>}
                            />
                        )
                    :
                    this.state.list.map((data, index)=>{
                        return <Draft
                            {...data}
                            id={index}
                            key={index}
                            onDelete={(id)=>{
                                console.log('[Delete]',id);
                                this.toggleDialog({
                                    manual: true,
                                    content: 'Cet article sera supprimé',
                                    actions: [
                                        <AdminButton
                                            onClick={()=>{
                                                this.toggleDialog({open: false})
                                            }}
                                        >Annuler</AdminButton>,
                                        <AdminButton
                                            color="error"
                                            variant="contained"
                                            onClick={()=>{
                                               this.toggleDialog({open: false})
                                               Management.removeDraft(id);
                                               this.fetch();
                                            }}
                                        >Oui</AdminButton>
                                    ]
                                })
                                // Management.removeDraft(id);
                                // this.fetch();
                            }}
                        />
                    })
                }
                {this.renderDialog()}
            </div>
        );
    }
}