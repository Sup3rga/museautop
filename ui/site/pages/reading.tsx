"use client";

import {useEffect, useRef} from "react";
import Link from "next/link";
import Articles from "@/server/data/Articles";
import {setVisites} from "@/app/(museautop)/actions";
import {ArticleSection} from "@/hooks/useArticleLazyLoad";
import {useReadingProgress} from "@/hooks/use-reading-progress";
import {streaming} from "@/ui/lib/streamuing";
import ReadingBody from "@/ui/site/partials/reading-body";
import ReadingHero from "@/ui/site/partials/reading-hero";
import ReadingSidebar from "@/ui/site/partials/reading-sidebar";
import Ressources from "@/ui/utils/Ressources";

type ReadingProps = {
    themes: string[];
    article: Articles;
    sections: ArticleSection[];
    similars: Articles[];
};

function countView() {
    return streaming.upstream({url: "/article/set/views"});
}

function ArticleFooter({article, themes}: {article: Articles; themes: string[]}) {
    const author = article.createdBy;
    return (
        <>
            <div className="article-tags">
                {themes.filter(Boolean).map((theme) => (
                    <Link key={theme} href={{pathname: "/articles", query: {theme}}} className="article-tag-pill">#{theme}</Link>
                ))}
            </div>
            {author && (
                <div className="author-card">
                    <div className="author-card-avatar">{author.firstname.charAt(0)}{author.lastname.charAt(0)}</div>
                    <div>
                        <p className="author-card-name">{author.firstname} {author.lastname}</p>
                        <p className="author-card-role">Rédacteur</p>
                    </div>
                </div>
            )}
        </>
    );
}

export default function Reading({themes, article, sections, similars}: ReadingProps) {
    const contentRef = useRef<HTMLElement>(null);
    const progress = useReadingProgress(contentRef, countView);

    streaming.init(Ressources.apis, {artid: article.id});

    useEffect(() => {
        setVisites({artid: article.id} as never).catch((error) => console.log('[ERR]', error));
    }, [article.id]);

    return (
        <>
            <div
                className="reading-progress lg:hidden"
                style={{width: `${progress}%`}}
                role="progressbar"
                aria-label="Progression de lecture"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
            />
            <ReadingHero article={article} themes={themes}/>
            <div className="article-body-layout flex! flex-col! lg:flex-row!">
                <article ref={contentRef} id="article-content" className="article-content lg:px-8! lg:pt-20! lg:pb-16! px-0! py-8! flex-[3]">
                    <ReadingBody key={article.slug} slug={article.slug} coverPath={article.caption} sections={sections}/>
                    <ArticleFooter article={article} themes={themes}/>
                </article>
                <ReadingSidebar similars={similars} progress={progress}/>
            </div>
        </>
    );
}
