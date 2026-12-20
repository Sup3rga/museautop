"use client";
import AlertableComponent from "./AlertableComponent";
import BlankLoader from "../widget/BlankLoader";
import Url from "../../utils/Url";
import Management from "../../utils/Management";
import Filter from "../../utils/Filter";
import {AdminAvatar} from "../../../../components/admin/controls/admin-avatar";
import {AdminButton} from "../../../../components/admin/controls/admin-button";
import {AdminChip} from "../../../../components/admin/controls/admin-chip";
import {AdminProgress} from "../../../../components/admin/controls/admin-progress";
import {Icon} from "../../components/Header";
import {createRef} from "react";
import Events from "../../utils/Events";
import Route from "../../utils/Route";
import Main from "../Main";
import Ressources from "@/ui/panel/utils/Ressources";

export default class UserInfo extends AlertableComponent{
    constructor(props) {
        super(props);
        this.input = createRef();
        this.state = {
            ...super.getState(),
            self: true,
            id: 0,
            avatar: null,
            active: false,
            createdAt: null,
            createdBy: null,
            firstname: null,
            lastname: null,
            level: null,
            branchesData: Filter.toOptions(Management.data.branchesData,'id', 'name'),
            mail: null,
            nickname: null,
            avatarUploading: null,
            uploadProgress: 0,
            phone: null,
            currentBranch: Main.branch,
            loadingError: null
        };
    }

    setReady(data){
        data = Filter.object(data, [
            'active','createdAt','createdBy','firstname','lastname',
            'level','mail','nickname','phone', 'id', 'avatar'
        ]);
        this.setState({
            loading: false,
            currentBranch: Main.branch in data.level ? Main.branch : Object.keys(data.level)[0],
            ...data
        });
    }

    reload(){
        this.state.self = /^(?:\/cmgr)?\/usr$/.test(Url.get());
        if(this.state.self){
            this.setReady(Management.data);
        }
        else{
            /^(?:\/cmgr)?\/communauty\/usr\/([0-9]+)$/.exec(Url.get());
            const id = RegExp.$1;
            if(!id){
                return this.changeValue('loadingError', true);
            }
            Management.getMemberData(id).then((data)=>{
                if(!data) return Route.back();
                this.setReady(data);
            }).catch(this.setReloadable.bind(this));
        }
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
        Events.on('nav', ()=>{
            if(/^(\/usr|\/communauty\/usr\/[0-9]+)$/.test(Url.get())){
                this.reload();
            }
        });
    }

    async upload(files){
        this.changeValue('avatarUploading', true);
        try{
            const data = await Management.setProfile(files, (progress)=>{
                this.changeValue('uploadProgress', progress);
            });
            Events.emit("personal-data-updated");
            this.setReady(data);
        }catch (content){
            this.toggleDialog({content});
        }
        this.changeValue('avatarUploading', false);
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        return (
            <div className="usr h-full w-full overflow-y-auto p-3 md:p-4">
                <div className="mx-auto flex w-full max-w-2xl flex-col gap-3">
                    <div className="id-box flex flex-col items-center gap-2 rounded-2xl border border-[#e7e8ee] bg-white/80 p-6 text-center">
                        <div className="relative">
                            <AdminAvatar className="avatar" src={this.state.avatar} overlay={
                                !this.state.avatarUploading ? null :
                                <div className="ui-container ui-absolute  mask ui-fluid ui-all-center">
                                    <AdminProgress value={this.state.uploadProgress}/>
                                </div>
                            }>
                                {this.state.firstname[0].toUpperCase()}
                            </AdminAvatar>
                            {
                                !this.state.self ? null :
                                <>
                                    <input
                                        type="file"
                                        className="ui-hide"
                                        ref={this.input}
                                        onChange={(e)=>this.upload(e.target.files[0])}
                                    />
                                    <AdminButton
                                        variant="contained"
                                        className="pick-photo"
                                        onClick={()=>this.input.current.click()}
                                    >
                                        <Icon icon="camera"/>
                                    </AdminButton>
                                </>
                            }
                        </div>
                        <div className="name flex items-center justify-center gap-2 text-xl font-bold text-[#12172d]">
                            {this.state.firstname+', '+this.state.lastname}
                            {this.state.createdBy ? null : <Icon icon="shield-alt"/>}
                        </div>
                        <div className="since text-sm text-[#5b6075]">
                            Membre depuis {Management.getDateString(this.state.createdAt, false)}
                        </div>
                        <div>
                            <AdminButton
                                startIcon={ <Icon icon="pen"/>}
                                className="mui-button"
                                onClick={()=>Route.pushState(Ressources.setupRef("/communauty/integration/"+this.state.id))}
                            >
                               Modifier les informations
                            </AdminButton>
                        </div>
                    </div>
                    <div className="infos flex flex-col rounded-2xl border border-[#e7e8ee] bg-white/80 px-4 py-2">
                        <div className="flex items-center gap-3 py-2 text-[#12172d]">
                            <Icon icon="sms"/>
                            <div className="min-w-0 break-words">
                                {this.state.mail}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 py-2 text-[#12172d]">
                            <Icon icon="at"/>
                            <div className="min-w-0 break-words">
                                {this.state.nickname}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 py-2 text-[#12172d]">
                            <Icon icon="phone"/>
                            <div className="min-w-0 break-words">
                                {this.state.phone}
                            </div>
                        </div>
                        {
                            !this.state.createdBy ? null :
                            <div className="flex items-center gap-3 py-2 text-[#12172d]">
                                <Icon icon="user-shield"/>
                                <div className="min-w-0 break-words">
                                    {this.state.createdBy.firstname+' '+this.state.createdBy.lastname}
                                </div>
                            </div>
                        }
                    </div>
                    <div className="branches flex flex-col gap-2 rounded-2xl border border-[#e7e8ee] bg-white/80 p-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <div className="w-full font-bold text-[#12172d]">
                                Filiale(s) assignée(s)
                            </div>
                        {
                            Object.keys(this.state.level).map((branch)=>{
                                return <AdminChip
                                    label={this.state.branchesData[branch]}
                                    variant={branch == this.state.currentBranch ? 'filled' : 'outlined'}
                                    key={this.state.branchesData[branch]}
                                    onClick={()=>this.changeValue('currentBranch', branch)}
                                />
                            })
                        }
                        </div>
                        {
                            Object.keys(this.state.level[this.state.currentBranch]).map((name) => {
                                const percent = this.state.level[this.state.currentBranch][name];
                                const style = {
                                    width: percent+'%',
                                    backgroundColor : (percent < 25 ? '#ffe8e8': percent < 50 ? '#fff5cf' : percent < 75? '#ebffe3' : '#d9e7ff')
                                }
                                return (
                                    <div key={name} className="relative flex items-center overflow-hidden rounded-lg bg-[#eeeef0] px-3 py-2 text-sm">
                                        <label className="relative z-10">{name}</label>
                                        <div
                                            className="absolute inset-y-0 left-0"
                                            style={style}
                                        />
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        )
    }
}