'use client';

import parser, {DOMNode, domToReact, Element} from "html-react-parser";
import {ArticleSection, useArticleLazyLoad} from "@/hooks/useArticleLazyLoad";

const PLACEHOLDER_CLASS = "min-h-[400px] rounded-[10px] bg-[#f9fafb]";

type ReadingBodyProps = {slug: string; coverPath: string; sections: ArticleSection[]};

function isCoverFigure(element: Element, coverPath: string): boolean {
    const image = element.children[0] as Element | undefined;
    return image?.attribs?.src == coverPath;
}

function parseSection(html: string, coverPath: string, isFirstSection: boolean) {
    let hasSeenFigure = false;
    return parser(html, {
        replace(node: DOMNode) {
            const element = node as Element;
            if (element.name != "figure" || element.attribs.class != "image") return;
            const isFirstFigure = isFirstSection && !hasSeenFigure;
            hasSeenFigure = true;
            if (isFirstFigure && isCoverFigure(element, coverPath)) return <div/>;
            return domToReact([element] as DOMNode[]);
        },
    });
}

export default function ReadingBody({slug, coverPath, sections}: ReadingBodyProps) {
    const {sections: loadedSections, registerSection, hasError} = useArticleLazyLoad(slug);

    return (
        <>
            {sections.map((section, index) => {
                const html = section.html || loadedSections[section.id];
                if (html) {
                    return <div key={section.id}>{parseSection(html, coverPath, index == 0)}</div>;
                }
                return <div key={section.id} id={section.id} ref={registerSection} className={PLACEHOLDER_CLASS}/>;
            })}
            {hasError && <p role="alert">Impossible de charger la suite de l&apos;article. Rechargez la page.</p>}
        </>
    );
}
