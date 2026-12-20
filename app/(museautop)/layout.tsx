import type { Metadata } from "next";
import Ressources from "@/ui/utils/Ressources";
import NavBar from "@/ui/site/components/navbar";
import Link from "next/link";
import {AnimatePresence} from "framer-motion";
import "@/styles/site.css"
import Cookie from "@/server/data/Cookie";
import {cookies} from "next/headers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  Cookie.setProvider(await cookies(), Cookie.processModes.NEXT);
  return (
      <>
        <NavBar/>
        <AnimatePresence mode={"wait"}>
            {children}
        </AnimatePresence>
        <footer className="site-footer">
          <p className="footer-logo">{Ressources.getProjectName()}</p>
          <ul className="footer-nav">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/articles">Articles</Link></li>
            <li><Link href="/punchlines">Punchlines</Link></li>
            <li><Link href="/contact-us">Contactez-nous</Link></li>
          </ul>
          <div className="footer-legal">
            <Link href="/legal/privacy">Confidentialité</Link>
            <Link href="/legal/terms">Conditions d&apos;utilisation</Link>
            <span>© 2026 {Ressources.getProjectName()}. Tous droits réservés.</span>
          </div>
        </footer>
      </>
  );
}
