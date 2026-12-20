"use client";

import type {ArticleSummary} from "@/lib/article-summary";
import Ressources from "@/ui/utils/Ressources";
import Link from "next/link";
import {motion} from "framer-motion";

type ArticleCardProps = {
    article: ArticleSummary;
    position: number;
};

function ArticleByline({article}: {article: ArticleSummary}) {
    if (!article.createdBy) {
        return null;
    }

    return (
        <p className="story-meta">
            Par {article.createdBy.firstname} {article.createdBy.lastname}, le{' '}
            {Ressources.getDate(article.postOn, 'dd/mm/yyyy')}. Lecture de {article.duration} min.
        </p>
    );
}

export default function ArticleCard({article, position}: ArticleCardProps) {
    let variant = 'story story-river';
    if (position === 1) {
        variant = 'story story-lead';
    } else if (position <= 5) {
        variant = 'story story-quad';
    }

    return (
        <Link href={`/articles/${article.slug}`} className={variant}>
            <motion.div
                layoutId={`article-image-${article.id}`}
                className="story-cover"
                style={{backgroundImage: `url(${article.caption})`}}
            />
            <div className="story-body">
                <motion.p layoutId={`article-themes-${article.id}`} className="story-kicker">
                    <span>{article.category.name}</span>
                    <span>{article.theme}</span>
                </motion.p>
                <h2 className="story-title">{article.title}</h2>
                {(position === 1 || position > 5) && <p className="story-dek">{article.resume}</p>}
                <ArticleByline article={article}/>
            </div>
        </Link>
    );
}
