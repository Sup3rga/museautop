"use client";
import React from 'react';
import {AdminIconButton} from "../../../../components/admin/controls/admin-icon-button";
import {AdminTextField} from "../../../../components/admin/controls/admin-text-field";
import {Icon} from "../../components/Header";
import BlankLoader, {EmptyView} from "../widget/BlankLoader";
import Management from "../../utils/Management";
import Url from "../../utils/Url";
import Route from "../../utils/Route";
import Events from "../../utils/Events";
import UploadAdapter from "../../utils/UploadAdapter";
import Constraint from "../../utils/Constraint";
import AlertableComponent from "./AlertableComponent";
import parser from "html-react-parser";
import dynamic from 'next/dynamic';
import {SendIcon, SendHorizontal} from "lucide-react";

const Editor = dynamic(() => import('../../components/Editor'), {
    ssr: false, // 👈 C'est ça qui règle le problème
    loading: () => <p>Chargement...</p>,
});


export default class Inbox extends AlertableComponent{
    constructor(props) {
        super(props);
        this.timer = null;
        this.state = {
            ...super.getState(),
            openReplier: false,
            loading: true,
            notFound: false,
            client: null,
            firstname: null,
            lastname: null,
            message: null,
            postOn: null,
            readBy: null,
            time: null,
            id: null,
            replies: [],
            replySubject: '',
            replyText: ''
        }
    }

    reload(){
        /^(?:\/cmgr)?\/messenging\/read\/([0-9]+)$/.exec(Url.get());
        const id = RegExp.$1;
        if(!id){
            return Route.back();
        }
        Management.getMessages(id).then((messageData)=>{
            if(!messageData){
                return this.changeValue('notFound', true);
            }
            this.setState(state => {
                return {
                    ...state,
                    loading: false,
                    ...messageData
                }
            });
            this.refresh();
        }).catch((message)=>{
            this.setReloadable(message);
        })
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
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

    componentWillUnmount() {
        super.componentWillUnmount();
        this.refresh(false);
    }

    changeValue(index, value){
        this.setState(state => {
            return {
                ...state,
                [index] : value
            }
        })
    }

    async reply(){
        this.toggleUploadInfo({
            text: 'Envoi de la réponse en cours...'
        });
        try{
            const data = await Management.sendMessageReply({
                msgid: this.state.id,
                subject: this.state.replySubject,
                message: this.state.replyText
            });
            this.setState(state => {
                return {
                    ...state,
                    ...data
                }
            });
            this.changeValue('openReplier', false);
            this.changeValue('replySubject', '');
            this.changeValue('replyText', '');
        }catch(content){
            this.toggleDialog({content});
        }
        this.toggleUploadInfo({open: false});
    }

    async delete(){
        this.toggleUploadInfo({
            text: 'Requête en cours...'
        });
        try{
            const data = await Management.deleteMessage({
                delid: this.state.id
            });
            this.toggleDialog({
                content: 'Message supprimé avec succes !'
            });
            setTimeout(()=>{
                if(this.mounted) Route.back();
            },3000);
        }catch(content){
            this.toggleDialog({content});
        }
        this.toggleUploadInfo({open: false});
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        if(this.state.notFound) return <EmptyView
            icon={<Icon icon='times'/>}
            text="Aucun message trouvé !"
        />
        if(this.state.loading) return <BlankLoader/>;
        let text = [];
        for(let i in this.state.message){
            if(this.state.message[i] == '\n'){
                text.push(<br/>)
            }
            text.push(this.state.message[i]);
        }
        return (
            <div className="inbox flex h-full w-full flex-col gap-3 p-3 md:p-4">
                <div className="flex flex-col gap-1 border-b border-[#eeeef0] pb-3">
                    <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 truncate text-xl font-bold text-[#12172d]">
                            {this.state.firstname+ ' ' + this.state.lastname}
                        </div>
                        {
                            this.state.openReplier ? null :
                            <div className="flex shrink-0 gap-1">
                                {
                                    !Management.isGranted(201) ? null:
                                    <AdminIconButton label="Répondre" onClick={()=>this.changeValue('openReplier', true)}>
                                        <Icon icon="reply"/>
                                    </AdminIconButton>
                                }
                                {
                                    !Management.isGranted(202) ? null:
                                    <AdminIconButton label="Supprimer" onClick={()=>this.delete()}>
                                        <Icon icon="trash"/>
                                    </AdminIconButton>
                                }
                            </div>
                        }
                    </div>
                    <div className="flex flex-wrap gap-x-4 text-sm text-[#5b6075]">
                        <span>
                            &lt;{this.state.client.mail}&gt;
                        </span>
                        <span>
                            {Management.getDateString(this.state.postOn)}
                        </span>
                    </div>
                </div>
                <div className="body relative min-h-0 flex-1 overflow-hidden">
                    <div className="flex h-full flex-col gap-3 overflow-y-auto">
                        <div className="rounded-2xl border border-[#e7e8ee] bg-white/80 p-4 whitespace-normal">
                            {text}
                        </div>
                        {
                            this.state.replies.map((data,key)=>{
                                return (
                                    <div key={key} className="ml-6 rounded-2xl border border-[#e7e8ee] bg-white/80 p-4">
                                        <div className="mb-3 flex flex-col gap-1 border-b border-[#eeeef0] pb-2 text-sm text-[#5b6075]">
                                            <div className="flex items-center gap-2 font-bold text-[#12172d]">
                                                <Icon icon="reply"/>
                                                <span>
                                                    {data.object}
                                                </span>
                                            </div>
                                            <div>
                                                <strong>Par : </strong>
                                                {data.createdBy.firstname+ ' ' +data.createdBy.lastname}
                                            </div>
                                            <div>
                                                {Management.getDateString(data.createdAt)}
                                            </div>
                                        </div>
                                        <div>
                                            {parser(data.body)}
                                        </div>
                                    </div>
                                );
                            })
                        }
                    </div>
                    <div className={"replier absolute inset-0 flex flex-col gap-3 bg-white "+(this.state.openReplier ? 'open' : '')}>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <div>
                                    <AdminIconButton label="Fermer" onClick={()=>this.changeValue('openReplier', false)}>
                                        <Icon icon="times"/>
                                    </AdminIconButton>
                                </div>
                                <div>
                                    <AdminIconButton label="Envoyer"
                                        onClick={()=>this.reply()}
                                        disabled={
                                            !Constraint.containsText(this.state.replySubject) ||
                                            !Constraint.containsText(this.state.replyText)
                                        }
                                        className="text-[#004]"
                                    >
                                        <SendHorizontal/>
                                    </AdminIconButton>
                                </div>
                            </div>
                            <div>
                                <AdminTextField
                                    placeholder={"Le sujet du message"}
                                    className="w-full"
                                    value={this.state.replySubject}
                                    onChange={(e)=>this.changeValue('replySubject', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="editor min-h-0 flex-1 overflow-y-auto">
                            <Editor
                                data={this.state.replyText}
                                onUpload={ async (file) => {
                                    const loader = {file: Promise.resolve(file)};
                                    const adapter = new UploadAdapter(loader,'mailimg', Management.server);
                                    const uploaded = await adapter.upload();
                                    return uploaded.default;
                                } }
                                onChange={ ( data ) => {
                                    this.changeValue('replyText', data);
                                } }
                            />
                        </div>
                    </div>
                </div>
                {this.renderDialog()}
            </div>
        )
    }
}