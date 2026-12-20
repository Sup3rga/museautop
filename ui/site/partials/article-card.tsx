"use client";

import Articles from "@/server/data/Articles";
import Ressources from "@/ui/utils/Ressources";
import Link from "next/link";
import {motion} from "framer-motion";

type ArticleCardProps = {
    article: Articles;
    position: number;
};

function ArticleByline({article}: {article: Articles}) {
    if (!article.createdBy) {
        return null;
    }

    return (
        <p className="article-row-meta">
            {`${article.createdBy.firstname} ${article.createdBy.lastname}`} &nbsp;·&nbsp;
            {Ressources.getDate(article.createdAt, 'dd/mm/yyyy')} &nbsp;·&nbsp;
            {article.duration} min.
        </p>
    );
}

export default function ArticleCard({article, position}: ArticleCardProps) {
    const isFirst = position === 1;

    return (
        <Link href={`/articles/${article.slug}`} className="article-row">
            <span className="article-row-num">{position.toString().padStart(2, '0')}</span>
            <div className="article-row-body">
                <div className="article-row-content">
                    <motion.p layoutId={`article-themes-${article.id}`} className="article-row-tag">{article.category.name} · {article.theme}</motion.p>
                    <h3 className="article-row-title">{article.title}</h3>
                    <ArticleByline article={article}/>
                </div>
                <motion.div
                    layoutId={`article-image-${article.id}`}
                    className={`article-row-img ${isFirst ? 'first-image' : ''} bg-cover!`}
                    style={{backgroundImage: `url(${article.caption})`}}
                />
            </div>
        </Link>
    );
}
