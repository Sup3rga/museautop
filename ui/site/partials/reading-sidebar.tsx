'use client';

import Link from "next/link";
import Articles from "@/server/data/Articles";

type ReadingSidebarProps = {similars: Articles[]; progress: number};

function ProgressGauge({progress}: {progress: number}) {
    return (
        <div className="reading-gauge" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <span className="sidebar-section-label">Progression</span>
            <div className="gauge-bar-bg">
                <div className="gauge-bar-fill" style={{width: `${progress}%`}}/>
            </div>
            <span className="gauge-label">{progress}%</span>
        </div>
    );
}

export default function ReadingSidebar({similars, progress}: ReadingSidebarProps) {
    return (
        <aside className="article-sidebar flex-[1]">
            <div className="sidebar-sticky">
                <ProgressGauge progress={progress}/>
                <span className="sidebar-section-label">Voir aussi</span>
                {similars.map((similar) => (
                    <Link key={similar.id} href={`/articles/${similar.slug}`} className="sidebar-related-item">
                        <div className="sidebar-related-thumb bg-cover!" style={{backgroundImage: `url(${similar.caption})`}}/>
                        <div>
                            <p className="sidebar-related-title">{similar.title}</p>
                            <p className="sidebar-related-meta">{similar.category.name} · {similar.duration} min</p>
                        </div>
                    </Link>
                ))}
            </div>
        </aside>
    );
}
