"use client";
import React from "react";
import {AdminChip} from "../../../../components/admin/controls/admin-chip";
import {Icon} from "../../components/Header";
import {EmptyView} from "../widget/BlankLoader";
import Events from "../../utils/Events";
import Management from "../../utils/Management";
import AlertableComponent from "./AlertableComponent";
import Link from "../../components/Link";
import UserRow from "../widget/UserRow";
import Main from "../Main";
import Ressources from "@/ui/panel/utils/Ressources";

function MessageRow(props){
    return <UserRow
        link={Ressources.setupRef('/messenging/read/'+props.id)}
        name={props.firstname+', '+props.lastname}
        date={props.postOn}
        info={props.message}
        read={props.readBy}
    />;
}

export default class Messages extends AlertableComponent{
    constructor(props) {
        super(props);
        this.timer = null;
        this.state = {
            ...super.getState(),
            perdate: false,
            pername: false,
            desc: true,
            list: [],
            time: null
        }
    }

    reload() {
        if(!Management.isGranted(200)){
            return this.banForPrivilege();
        }
        Management.getMessages().then((data)=>{
            this.changeState({
                loading: false,
                list: data
            });
            this.refresh();
        }).catch(this.setReloadable.bind(this));
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
        Events.on('new-contact-message', ()=>{
            this.changeValue('list', Management.data.messages[Main.branch]);
        },this)
        .on('personal-data-updated', ()=>{
            this.reload();
        },this);
    }

    componentWillUnmount(){
        super.componentWillUnmount();
        this.refresh(false);
    }

    refresh(open = true){
        if(open){
            this.timer = setInterval(()=>{
                this.changeValue('time', new Date());
            },1000);
        }
        else{
            clearInterval(this.timer);
        }
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        return (
            <div className="flex h-full w-full flex-col gap-3 p-3 md:p-4">
                <div className="flex flex-wrap items-center gap-2">
                    <h1 className="mr-auto text-xl font-bold text-[#12172d]">Messagerie</h1>
                    <AdminChip
                        variant={this.state.perdate ? 'filled' : 'outlined'}
                        icon={<Icon mode="ion" icon={this.state.perdate ? "eye" : 'eye-disabled'}/>}
                        label="Par Date"
                        className="cursor-pointer"
                        onClick={()=>{
                            this.changeValue('pername', false);
                            this.changeValue('perdate', !this.state.perdate)
                        }}
                    />
                    <AdminChip
                        variant={this.state.pername ? 'filled' : 'outlined'}
                        icon={<Icon mode="ion" icon={this.state.pername ? "eye" : 'eye-disabled'}/>}
                        label="Par nom du client"
                        className="cursor-pointer"
                        onClick={()=>{
                            this.changeValue('perdate', false);
                            this.changeValue('pername', !this.state.perdate)
                        }}
                    />
                    <AdminChip
                        icon={<Icon icon={this.state.desc ? 'sort-alpha-down' : 'sort-alpha-down-alt'}/>}
                        className="cursor-pointer"
                        onClick={()=>this.changeValue('desc', !this.state.desc)}
                    />
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-[#e7e8ee] bg-white/80 p-2">
                    {
                        !this.state.list.length ?
                         <EmptyView
                            icon={<Icon icon="sms"/>}
                            text="Aucun message"
                         /> :
                         this.state.list.map((data, index)=>{
                            return <MessageRow {...data} key={index}/>
                         })
                    }
                </div>
                {this.renderDialog()}
            </div>
        )
    }
}