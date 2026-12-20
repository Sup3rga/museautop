"use client";
import Link from "next/link";
import {motion} from "framer-motion";
import Articles from "@/server/data/Articles";

export default function Headlines({headLines} : {headLines: Articles}){
    return (
        <Link className="story" href={`/articles/${headLines.slug}`}>
            <motion.div
                layoutId={`article-image-${headLines.id}`}
                className="story-cover"
                style={{backgroundImage: `url(${headLines.caption})`}}
            />
            <div className="story-body">
                <p className="rubric">{headLines.category.name}</p>
                <h1 className="story-title">{headLines.title}</h1>
                <p className="story-dek">{headLines.resume}</p>
                {headLines.createdBy && (
                    <p className="story-meta">Par {headLines.createdBy.firstname} {headLines.createdBy.lastname}</p>
                )}
            </div>
        </Link>
    )
}
