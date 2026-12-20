'use client';

import {motion} from "framer-motion";
import Articles from "@/server/data/Articles";
import {streaming} from "@/ui/lib/streamuing";
import Ressources from "@/ui/utils/Ressources";

type ReadingHeroProps = {article: Articles; themes: string[]};

function getInitials(author: {firstname: string; lastname: string}): string {
    return `${author.firstname.charAt(0)}${author.lastname.charAt(0)}`.toUpperCase();
}

function HeroTitle({title}: {title: string}) {
    const words = title.split(" ");
    const lastWord = words.pop();
    return <h1 className="article-title">{words.join(" ")} <em>{lastWord}</em></h1>;
}

function HeroMeta({article}: {article: Articles}) {
    const author = article.createdBy;
    return (
        <div className="article-meta-bar flex!">
            {author && (
                <>
                    <div className="author-avatar">{getInitials(author)}</div>
                    <div className="author-info">
                        <span className="author-name">{author.firstname} {author.lastname}</span>
                        <span className="author-role">Rédacteur</span>
                    </div>
                    <div className="meta-divider m-2! lg:mx-[20px]!"/>
                </>
            )}
            <div className="meta-item">
                <span className="meta-value">{Ressources.getDate(article.postOn, ['day', 'month'])}</span>
                <span className="meta-label">{Ressources.getDate(article.postOn, ['year'])}</span>
            </div>
            <div className="meta-item">
                <span className="meta-value">{article.duration} min</span>
                <span className="meta-label">lecture</span>
            </div>
            {typeof article.stats.views != "undefined" && (
                <div className="meta-item">
                    <span className="meta-value">
                        <streaming.ui.text url={"/article/get/stats"} filter={"views"} placeholder={article.stats.views}/>
                    </span>
                    <span className="meta-label">lectures</span>
                </div>
            )}
        </div>
    );
}

function HeroImage({article}: {article: Articles}) {
    return (
        <motion.div layoutId={`article-image-${article.id}`} className="article-hero-right lg:flex-[2] lg:h-auto h-[40vh]! relative">
            <div className="hero-date-badge">
                <span className="day">{Ressources.getDate(article.postOn, ['day'])}</span>
                <span className="month">{Ressources.getDate(article.postOn, ['month'])}</span>
            </div>
            <div
                className="bg-cover absolute! article-image top-0 left-0 right-0 bottom-0"
                style={{backgroundImage: `url(${article.caption})`}}
                role="img"
                aria-label={article.title}
            />
        </motion.div>
    );
}

export default function ReadingHero({article, themes}: ReadingHeroProps) {
    return (
        <section className="article-hero flex! flex-col-reverse! lg:flex-row!">
            <div className="article-hero-left lg:flex-[2]">
                <motion.div layoutId={`article-themes-${article.id}`} className="article-tag-line">
                    <span className="tag-category">{article.category.name}</span>
                    {themes.map((theme) => <span key={theme} className="tag-secondary">{theme}</span>)}
                </motion.div>
                <HeroTitle title={article.title}/>
                <p className="article-standfirst">{article.resume}</p>
                <HeroMeta article={article}/>
            </div>
            <HeroImage article={article}/>
        </section>
    );
}
