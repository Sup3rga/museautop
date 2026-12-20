import Link from "next/link";

export type LegalSection = {id: string; title: string; text: string};

type LegalDocumentProps = {
    title: string;
    intro: string;
    sections: LegalSection[];
};

function LegalMasthead({title, intro}: Omit<LegalDocumentProps, "sections">) {
    return (
        <header className="legal-masthead">
            <h1 className="legal-title">{title}</h1>
            <p className="legal-intro">{intro}</p>
            <p className="legal-date">Dernière mise à jour : 20 décembre 2026</p>
        </header>
    );
}

export default function LegalDocument({sections, ...masthead}: LegalDocumentProps) {
    return (
        <article>
            <LegalMasthead {...masthead}/>
            <div className="legal-body">
                <nav aria-label="Sommaire" className="legal-toc">
                    <ul>
                        {sections.map((section) => (
                            <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                        ))}
                    </ul>
                </nav>
                <div>
                    {sections.map((section) => (
                        <section key={section.id} id={section.id} className="legal-section">
                            <h2>{section.title}</h2>
                            {section.text.split("\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </section>
                    ))}
                    <p className="legal-contact">
                        Pour toute question, <Link href="/contact-us">contactez-nous</Link>.
                    </p>
                </div>
            </div>
        </article>
    );
}
