"use client";
import React from "react";
import {Icon} from "../../components/Header";
import Route from "../../utils/Route";
import {AdminChip} from "../../../../components/admin/controls/admin-chip";
import {AdminFab} from "../../../../components/admin/controls/admin-fab";
import Field from "../../components/Field";
import AlertableComponent from "./AlertableComponent";
import Management from "../../utils/Management";
import UserRow from "../widget/UserRow";
import Main from "../Main";
import AuthBox from "../widget/AuthBox";
import {EmptyView} from "../widget/BlankLoader";
import Ressources from "@/ui/panel/utils/Ressources";

function ManagerRow(props){
    const {modifier = null, state = null} = props;
    // console.log('[Props]',props);
    return (
        <div className="row w-full">
           <UserRow
             name={props.firstname+' ' +props.lastname}
             link={Ressources.setupRef("/communauty/usr/"+props.id)}
             avatar={props.avatar}
             options={[
                 {
                     label: "Modifier Mot de passe",
                     className: 'option-item',
                     icon: <Icon icon="key"/>,
                     click: (e,close)=>{
                         close();
                         if(modifier){
                             modifier('showBox', props.id);
                         }
                     }
                 },
                 {
                     label: props.active ? "Désactiver" : "Activer",
                     icon: <Icon icon={props.active ? "lock" : "lock-open"}/>,
                     className: 'option-item',
                     click: (e,close)=>{
                         close();
                         if(state){
                             state({
                                 showAuth: props.id,
                                 block: !props.active
                             });
                         }
                     }
                 },
                 {
                     label: "Modifier les informations",
                     className: 'option-item',
                     icon: <Icon icon="info-circle"/>,
                     click: ()=>Route.pushState("./communauty/integration/"+props.id)
                 }
             ]}
             info={
                 !props.active ?
                 <div className="status flex items-center gap-1 text-sm text-[#c42b3a]">
                     <Icon icon="lock"/> compte bloqué
                 </div>
                 :
                     !props.status[Main.branch] ? null
                     :
                     props.status[Main.branch].map((status,key)=>{
                         return <AdminChip
                             variant="filled"
                             key={key}
                             label={status}
                             className="m-0.5"
                         />
                     })
             }
           />
        </div>
    )
}

export default class Communauty extends AlertableComponent{

    constructor(props) {
        super(props);
        this.password = null;
        this.auth = null;
        this.currentMan = 0;
        this.state = {
            ...super.getState(),
            name: '',
            block: null,
            showAuth: 0,
            showBox: 0,
            list: []
        };
    }

    reload() {
        console.log('[Fetching...]')
        Management.getAllMembers().then((data)=>{
            console.log('[Data]',data);
            this.changeState({
                loading: false,
                list: data
            });
        }).catch((message)=>{
            this.setReloadable(message);
        })
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
    }

    async submit(){
        const passwordChange = this.password && this.state.block === null;
        console.log('Debug>>>',  passwordChange, this.state.block, this.password);
        if(!passwordChange && typeof this.state.block != 'boolean'){
            return;
        }
        try {
            this.toggleUploadInfo({
                text: passwordChange ? 'Réinitialisation du mot de passe en cours...' :
                !this.state.block ? 'Blocage du compte en cours...' : 'Déblocage du compte en cours...'
            });
            let data = [];
            // console.log('[mod]', passwordChange, this.auth, this.password);
            if(passwordChange) {
                data = await Management.changePassword({
                    psw: this.password,
                    manid: this.currentMan,
                    auth: this.auth
                });
            }
            else{
                data = await Management.blockManager({
                    manid: this.currentMan,
                    auth: this.auth,
                    block: this.state.block
                });
            }
            this.toggleDialog({
                content: passwordChange ? "Réinitialisation réussie !" :
                    !this.state.block ? 'Blocage de compte réussi' : 'Déblocage de compte réussi'
            });
            this.changeValue('list',data);
        }catch (content){
            this.toggleDialog({content});
        }
        this.toggleUploadInfo({open: false})
    }

    reset(){
        this.password = null;
        this.state.block = null;
        this.currentMan = null;
        this.auth = null;
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        let ttl = 0;
        return (
            <div className="communauty flex h-full w-full flex-col">
                <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 md:p-4">
                    <div className="flex items-center">
                        <Field placeholder="Recherchez quelqu'un"
                            className="field w-full sm:w-72"
                            value={this.state.name}
                            onChange={(e)=>this.changeValue('name',e.target.value)}
                        />
                    </div>
                    <div className="list min-h-0 flex-1 overflow-y-auto rounded-2xl border border-[#e7e8ee] bg-white/80 p-2 pb-20">
                        {
                            !this.state.list.length ?
                             <EmptyView
                                icon={<Icon icon="users"/>}
                                text="Aucun membre trouvé !"
                             />
                             :
                            this.state.list.map((data, key)=>{
                                if(
                                    this.state.name.length &&
                                    data.firstname.toLowerCase().indexOf(this.state.name.toLowerCase()) < 0 &&
                                    data.lastname.toLowerCase().indexOf(this.state.name.toLowerCase()) < 0
                                ){
                                    return null;
                                }
                                ttl++;
                                // console.log('[Data]',data);
                                return <ManagerRow
                                        key={key}
                                        {...data}
                                        modifier={this.changeValue.bind(this)}
                                        state={this.changeState.bind(this)}
                                />
                            })
                        }
                        {
                            this.state.list.length && !ttl ?
                                <EmptyView
                                    icon={<Icon icon="users"/>}
                                    text={
                                        <>
                                            Aucun membre trouvé pour <b>{this.state.name}</b>
                                        </>
                                    }
                                /> : null
                        }
                    </div>
                </div>
                <AuthBox
                    confirmation
                    title="Réinitialisation mot de passe"
                    authenticate={false}
                    actionText="Modifier"
                    hint="Nouveau mot de passe"
                    open={this.state.showBox}
                    onSubmit={(password, confirmation)=>{
                        this.password = password;
                        this.auth = confirmation;
                        this.currentMan = this.state.showBox;
                        this.submit();
                        this.changeState({
                            showBox: 0,
                            showAuth: 0
                        });
                    }}
                    onAbort={()=>{
                        this.reset();
                        this.changeValue('showBox', 0);
                    }}
                />
                <AuthBox
                    open={this.state.showAuth}
                    title="Authentification"
                    onSubmit={(password)=>{
                        this.auth = password;
                        if(!this.password){
                            this.currentMan = this.state.showAuth;
                        }
                        this.submit();
                        this.changeValue('showAuth', 0);
                    }}
                    onAbort={()=>{
                        this.reset();
                        this.changeValue('showAuth', 0);
                    }}
                />
                <AdminFab label="Intégration" onClick={()=>Route.pushState("./communauty/integration")}/>
                {this.renderDialog()}
            </div>
        )
    }
}