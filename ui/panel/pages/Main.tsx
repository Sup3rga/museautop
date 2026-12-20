import React from 'react';
import {Montserrat} from 'next/font/google';
import {io, type Socket} from 'socket.io-client';
import Management from "../utils/Management";
import Url from "../utils/Url";
import Events from "../utils/Events";
import Ressources from "../utils/Ressources";
import Route from "../utils/Route";
import Filter from "../utils/Filter";
import {canView, getNavItems, type PanelRoutes} from "./panel-access";
import {PanelShell} from "../../../components/admin/panel-shell";
import {AdminButton} from "../../../components/admin/controls/admin-button";
import {AdminDialog, type AdminDialogProps} from "../../../components/admin/controls/admin-dialog";
import {AdminMenu} from "../../../components/admin/controls/admin-menu";

const montserrat = Montserrat({subsets: ['latin']});
// Management is untyped JavaScript; read it lazily because of a circular import.
const getManagement = () => Management as any;

type MainState = {route: string; back: boolean; branch: number; isLogoutOpen: boolean; isLogoutForced: boolean};

export default class Main extends React.Component<{children?: React.ReactNode}, MainState>{

    static socket: Socket | null = null;
    static branch: number | null = null;
    routes: PanelRoutes;
    branches: Record<string, any>;

    constructor(props: {children?: React.ReactNode}) {
        super(props);
        Main.retryConnection();
        this.routes = getManagement().getRoutes();
        this.branches = Main.getBranchOptions();
        const firstBranch = Number(Object.keys(getManagement().data.branches)[0]);
        Main.branch = firstBranch;
        this.state = {route: Url.get(), back: false, branch: firstBranch, isLogoutOpen: false, isLogoutForced: false};
    }

    static getBranchOptions(){
        const source: any = Filter.toOptions(getManagement().data.branchesData, 'id', 'name');
        const branches: Record<string, any> = {};
        for(const id in getManagement().data.branches){
            branches[id] = source[id];
        }
        return branches;
    }

    static retryConnection(){
        Main.socket = io(Ressources.apis);
        Main.socket.on("connected", () => Events.emit('connected'));
    }

    static retryStorage(){}

    static DialogBox(props: AdminDialogProps){
        return <AdminDialog {...props}/>;
    }

    static MenuList(props: React.ComponentProps<typeof AdminMenu>){
        return <AdminMenu {...props}/>;
    }

    componentDidMount() {
        window.addEventListener("popstate", () => Events.emit("nav"));
        if(!getManagement().data.token){
            this.openLogout(true);
            return;
        }
        Management.watch().bind();
        this.listenToPanelEvents();
    }

    listenToPanelEvents(){
        const context: any = this;
        Events.on("nav", () => this.setState({route: Url.get()}), context);
        Events.on('set-prev', (back: boolean) => this.setState({back}), context);
        Events.on('personal-data-updated', () => this.forceUpdate(), context);
        Events.on("logout-requirement", async () => {
            getManagement().data.token = null;
            await Management.commit();
            this.openLogout(true);
        }, context);
    }

    openLogout(isForced = false){
        this.setState({isLogoutOpen: true, isLogoutForced: isForced});
    }

    confirmLogout(){
        this.setState({isLogoutOpen: false});
        getManagement().storage.setItem('agent', null).then(() => {
            Events.emit('reset-view');
            Route.pushState(Ressources.setupRef('/'));
            Main.socket?.close();
        });
    }

    changeBranch(branch: number){
        Main.branch = branch;
        Events.emit('branch-switch', branch);
        this.setState({branch});
    }

    getTopBar(){
        const openSettings = () => Route.pushState(Ressources.setupRef("/settings"));
        return {
            title: Management.getProjectName(),
            canGoBack: this.state.back,
            onBack: () => Route.back(),
            user: getManagement().data,
            branches: this.branches,
            branch: this.state.branch,
            onBranchChange: (branch: number) => this.changeBranch(branch),
            onAccount: () => Route.pushState(Ressources.setupRef("/usr")),
            onSettings: Management.isGranted(300) ? openSettings : undefined,
            onLogout: () => this.openLogout()
        };
    }

    renderLogoutButtons(){
        return (
            <>
                {!this.state.isLogoutForced && (
                    <AdminButton onClick={() => this.setState({isLogoutOpen: false})}>Annuler</AdminButton>
                )}
                <AdminButton onClick={() => this.confirmLogout()}>Oui</AdminButton>
            </>
        );
    }

    render() {
        return (
            <>
                <PanelShell projectName={Management.getProjectName()} items={getNavItems(this.routes, this.state.route)}
                    topBar={this.getTopBar()} fontClassName={montserrat.className}>
                    {canView(this.routes, this.state.route)
                        ? this.props.children
                        : <p role="alert" className="p-4 text-center">Vous n'avez pas accès à cette page.</p>}
                </PanelShell>
                <Main.DialogBox title="Déconnexion" open={this.state.isLogoutOpen}
                    content="Vous allez vous déconnecter !" buttons={this.renderLogoutButtons()}/>
            </>
        );
    }
}
