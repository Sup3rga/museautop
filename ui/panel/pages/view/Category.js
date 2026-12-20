"use client";
import React from 'react';
import {AdminButton} from "../../../../components/admin/controls/admin-button";
import {AdminChip} from "../../../../components/admin/controls/admin-chip";
import {AdminTextField} from "../../../../components/admin/controls/admin-text-field";
import {Icon} from "../../components/Header";
import Main from "../Main";
import AlertableComponent from "./AlertableComponent";
import Management from "../../utils/Management";
import Url from "../../utils/Url";
import Events from "../../utils/Events";
import {EmptyView} from "../widget/BlankLoader";


export default class Category extends AlertableComponent{

    constructor(props) {
        super(props);
        this.name = '';
        this.sector = /\/writing/.test(Url.get()) ? 'writing' : 'punchlines';
        Management.setCategoriesStorage();
        this.categories = Management.data.categories[this.sector];
        this.submitable = {
            save: [],
            delete: []
        };
        this.state = {
            ...super.getState(),
            name: '',
            editMode: false,
            deletableCount: 0,
            modified: false,
            list: []
        }
    }

    reload(){
        if(!Management.isGranted(this.sector == 'writing' ? 4 : 104)){
            return this.banForPrivilege();
        }
        Management[this.sector == 'writing' ? 'getArticlesCategory' : 'getPunchlinesCategory']().then((data)=>{
            console.log('[Data...',data);
            this.setState(state => {
                return {
                    ...state,
                    loading: false,
                    list: data
                }
            })
        }).catch(message => {
            this.setReloadable(message);
        })
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
    }

    exists(name){
        let categories = this.state.list,
            result = false;
        name = name.toLowerCase();
        for(let i in categories){
            if(categories[i].name.toLowerCase() === name){
                result = true;
                break;
            }
        }
        if(result){
            for(let i in this.submitable.save){
                if(this.submitable.save[i].name.toLowerCase() === name){
                    result = true;
                    break;
                }
            }
        }
        return result;
    }

    deleteByName(list, name){
        let result = [];
        name = name.toLowerCase();
        for(let i in list){
            if(list[i].name.toLowerCase() !== name){
                result.push(list[i]);
            }
        }
        return result;
    }

    addCategory(name){
        if(this.exists(name)){
            this.toggleDialog({
              content: 'Cette catégorie existe déjà !'
            });
            return;
        }
        this.deleteByName(this.submitable.save, name);
        const item = {name: name};
        this.submitable.save.push(item);
        this.setState(state => {
            return {
                ...state,
                list: [ ...state.list, {name: name}],
                deletableCount: this.submitable.delete.length,
            }
        });
    }

    removeCategory(data, restore = false){
        let list = this.deleteByName(this.state.list, data.name);
        if(!restore) {
            if('id' in data) {
                this.submitable.delete.push(data);
            }
        }
        else{
            this.submitable.delete = this.deleteByName(this.submitable.delete, data.name);
            if('id' in data) {
                list.push(data);
            }
        }
        this.setState(state=> {
            return {
                ...state,
                list,
                deletableCount: this.submitable.delete.length
            }
        });
    }

    async submit(){
        let query = {
            save: [],
            del: [],
            ...Management.defaultQuery()
        }, item;
        if(this.state.editMode){
            query.save.push({
                ...this.state.editMode,
                name: this.state.name
            });
        }
        else {
            for (let i in this.submitable.save) {
                item = {name: this.submitable.save[i].name};
                if ('id' in this.submitable.save[i]) {
                    item.id = this.submitable.save[i].id;
                }
                query.save.push(item);
            }
            for (let i in this.submitable.delete) {
                query.del.push(this.submitable.delete[i].id);
            }
        }
        // console.log('[Sector]',this.sector,query);
        this.showLoading();
        try {
            const data = await Management.commitCategory(query, this.sector);
            this.toggleDialog({
                content: data.message.length ? data.message : Management.readCode(data.code),
                manual: true
            });
            this.submitable.save = [];
            this.submitable.delete = [];
            this.setState(state => {
                return {
                    ...state,
                    editMode: false,
                    name: '',
                    list: data.data
                }
            })
        }catch(message){
            this.toggleDialog({
                content: message,
                manual: true
            });
        }
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        return (
            <div className="ui-container ui-size-fluid ui-fluid-height ui-column category-editor">
                <div className="ui-container ui-size-fluid ui-vertical-center">
                    <div className="flex w-full flex-wrap items-center gap-4">
                        <div>
                            <AdminTextField
                                label="Catégorie"
                                value={this.state.name}
                                onChange={(e)=> {
                                    this.setState(state => {
                                        return {...state, name: e.target.value}
                                    });
                                }}
                            />
                        </div>
                        <div>
                            {
                                this.state.editMode ?
                                    <AdminButton
                                        endIcon={<Icon icon="times"/>}
                                        variant="outlined"
                                        color="error"
                                        onClick={()=>{
                                            this.setState(state => {
                                                return {
                                                    ...state,
                                                    editMode: false,
                                                    name: ''
                                                }
                                            })
                                        }}
                                    >
                                        Annuler
                                    </AdminButton>
                                    :
                                    <AdminButton
                                        endIcon={<Icon icon="plus"/>}
                                        variant="contained"
                                        onClick={()=>{
                                            if(!this.state.name.length) return;
                                            this.addCategory(this.state.name);
                                            this.setState(state => {
                                                return {...state, name: ''}
                                            })
                                        }}
                                    >
                                        Ajouter
                                    </AdminButton>
                            }
                        </div>
                        <div>
                            <AdminButton
                                endIcon={<Icon icon="save"/>}
                                variant="contained"
                                disabled={this.submitable.save.length || this.state.deletableCount || this.state.editMode ? false : true}
                                onClick={()=>this.submit()}
                            >
                                Enregistrer les changements
                            </AdminButton>
                        </div>
                    </div>
                </div>
                {
                    !this.state.deletableCount ? null :
                    (
                        <>
                            <div className="ui-container ui-size-fluid head">À supprimer</div>
                            <div className="ui-container ui-size-fluid ui-scroll-y category-list">
                                <div className="flex w-full flex-wrap items-center gap-4">
                                    {
                                        this.submitable.delete.map((data,index)=>{
                                            return(
                                                <div key={index}>
                                                    <AdminChip
                                                        color="warning"
                                                        key={index}
                                                        label={data.name}
                                                        onDelete={()=>this.removeCategory(data, true)}
                                                    />
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        </>
                    )
                }
                <div className="ui-container ui-size-fluid head">Toutes les catégories</div>
                <div className="ui-container ui-size-fluid ui-scroll-y category-list">
                    <div className="flex w-full flex-wrap items-center gap-4">
                        {
                            !this.state.list.length ?
                                <EmptyView
                                    text="Aucune catégorie n'a été définie"
                                    icon={<Icon icon="filter"/>}
                                />
                            :
                            this.state.list.map((data,index)=>{
                                return(
                                    <div key={index}>
                                        <AdminChip
                                            variant={'id' in data ? 'filled' : 'outlined'}
                                            color={'id' in data ? 'default' : 'success'}
                                            key={index}
                                            label={data.name}
                                            onDelete={()=>this.removeCategory(data)}
                                            onClick={()=>{
                                                this.setState(state => {
                                                    return {
                                                        ...state,
                                                        name: data.name,
                                                        editMode: data
                                                    }
                                                })
                                            }}
                                        />
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
                {super.renderDialog()}
            </div>
        )
    }
}