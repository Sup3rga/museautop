import Link from "next/link";
import Articles from "@/server/data/Articles";
import Punchlines from "@/server/data/Punchlines";
import Ressources from "@/ui/utils/Ressources";
import Headlines from "@/ui/site/components/headlines";
import PunchlinePreview from "@/ui/site/components/punchline_preview";

interface _HomeProps{
    lastArticles: Articles[]
    headLines: Articles | null
    lastPunchlines: Punchlines[]
    totalArticles: number
    totalPunchlines: number
}

function FrontStory({article}: {article: Articles}) {
    return (
        <Link href={`/articles/${article.slug}`} className="story">
            <div className="story-cover" style={{backgroundImage: `url(${article.caption})`}}/>
            <div className="story-body">
                <p className="rubric">{article.category.name}</p>
                <h2 className="story-title">{article.title}</h2>
                <p className="story-meta">
                    {article.createdBy && <>Par {article.createdBy.firstname} {article.createdBy.lastname}, le </>}
                    {Ressources.getDate(article.postOn, 'dd/mm/yyyy')}
                </p>
            </div>
        </Link>
    );
}

export default function Home({lastArticles, headLines, lastPunchlines, totalPunchlines} : _HomeProps){
    const others = lastArticles.filter((article) => article.id !== headLines?.id);
    const lead = headLines ?? others.shift() ?? null;
    const left = others.slice(0, 2);
    const right = others.slice(2, 4);
    const more = others.slice(4);

    return (
        <div id="home" className="page">
            <section className="front">
                {!lead && <p className="front-empty">Aucun article pour le moment. Revenez bientôt.</p>}
                <div className="front-column">
                    {left.map((article) => <FrontStory article={article} key={article.id}/>)}
                </div>
                <div className="front-lead">{lead && <Headlines headLines={lead}/>}</div>
                <div className="front-column">
                    {right.map((article) => <FrontStory article={article} key={article.id}/>)}
                </div>
            </section>

            <section className="front-more">
                {more.length > 0 && (
                    <>
                        <h2 className="section-title">Derniers articles</h2>
                        <div className="front-more-grid">
                            {more.map((article) => <FrontStory article={article} key={article.id}/>)}
                        </div>
                    </>
                )}
                <p className="front-all"><Link className="text-link" href="/articles">Tous les articles</Link></p>
            </section>

            {totalPunchlines > 0 && (
                <section className="home-punch">
                    <div className="home-punch-inner">
                        <h2 className="section-title">Les mots qui restent</h2>
                        <p className="home-punch-sub">Des extraits choisis, mis en scène pour frapper plus fort.</p>
                        <div className="home-punch-grid">
                            {lastPunchlines.map((punchline) => (
                                <PunchlinePreview punchline={JSON.stringify(punchline)} key={punchline.id}/>
                            ))}
                        </div>
                        <Link className="text-link" href="/punchlines">Toutes les punchlines</Link>
                    </div>
                </section>
            )}
        </div>
    )
}
