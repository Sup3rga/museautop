"use client";
import {visites} from "@/app/(museautop)/actions";

import Ressources from "@/ui/utils/Ressources";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import Link from "next/link";

interface _LinkInfo {
    href: string
    label: string
    ascendant?: boolean
}

const links : _LinkInfo[] = [
    {href: "/", label: "Accueil"},
    {href: "/articles", label: "Articles", ascendant: true},
    {href: "/punchlines", label: "Punchlines", ascendant: true},
    {href: "/contact-us", label: "Contactez-nous"}
];

export default function NavBar(){
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useEffect(() => {
        visites().then((e)=>console.log('[FUnc]',e)).catch((err)=>console.log('[Err]',err));
    }, []);
    const isActive = (link: _LinkInfo) => link.ascendant ? pathname.startsWith(link.href) : pathname === link.href;
    const renderLink = (link: _LinkInfo) => (
        <Link
            href={link.href}
            className={isActive(link) ? "active" : ""}
            aria-current={isActive(link) ? "page" : undefined}
            onClick={() => setIsMenuOpen(false)}
        >
            {link.label}
        </Link>
    );

    return (
        <header className="nav-header">
            <div className="masthead-row">
                <button
                    type="button"
                    className="menu-button"
                    aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span/><span/><span/>
                </button>
                <Link className="nav-logo" href="/">
                    <div className="ui-element navbar-logo ui-size-4 ui-image"/>
                    {Ressources.getProjectName()}
                </Link>
            </div>
            <nav aria-label="Rubriques">
                <ul className="nav-links hidden lg:flex">
                    {links.map((link) => <li key={link.href}>{renderLink(link)}</li>)}
                </ul>
                {isMenuOpen && (
                    <ul className="mobile-nav">
                        {links.map((link) => <li key={link.href}>{renderLink(link)}</li>)}
                    </ul>
                )}
            </nav>
        </header>
    )
}
