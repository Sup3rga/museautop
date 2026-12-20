import Management from "../utils/Management";
import Url from "../utils/Url";
import Ressources from "../utils/Ressources";

export type PanelRoutes = Record<string, {text?: string; privilege?: number}>;

const NAV_ORDER = ["/", "/writing", "/studio", "/communauty", "/messenging"];

export function canView(routes: PanelRoutes, path: string){
    const guarded = Object.entries(routes).map(([route, config]) => ({route, privilege: config.privilege}));
    guarded.push({route: "/settings", privilege: 300});
    return guarded.every(({route, privilege}) =>
        !privilege || !Url.match(route, path) || Management.isGranted(privilege));
}

export function getNavItems(routes: PanelRoutes, currentPath: string){
    return NAV_ORDER
        .filter(key => canView(routes, key))
        .map(key => ({
            route: key,
            href: Ressources.setupRef(key),
            label: routes[key].text ?? key,
            active: key == '/' ? currentPath == key : Url.match(key, currentPath)
        }));
}
