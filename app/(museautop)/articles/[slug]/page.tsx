import {Metadata} from "next";
import Wayto from "@/server/controller/wayto";
import Reading from "@/ui/site/pages/reading";
import Oups from "@/ui/site/pages/oups";
import {Props} from "@/app/types";

const SITE_NAME = "Musautop";
const INITIAL_SECTION_COUNT = 2;
const COVER_WIDTH = 400;
const COVER_HEIGHT = 200;

async function extractData(params : Promise<Record<any, any>>){
    const {slug} = await params;
    return await Wayto.getReadingPageData(slug);
}

export async function generateMetadata({params} : Props): Promise<Metadata>{
    const request = await extractData(params);
    if(request.error) return {};
    const {article} = request.data;
    const url = `/articles/${article.slug}`;
    const images = [{url: article.caption, height: COVER_HEIGHT, width: COVER_WIDTH}];

    return {
        title: article.title,
        description: article.resume,
        alternates: {canonical: url},
        openGraph: {type: "article", title: article.title, description: article.resume, siteName: SITE_NAME, url, images},
        twitter: {card: "summary_large_image", title: article.title, description: article.resume, images},
    };
}

function toJsonLd(article : any): string {
    const author = article.createdBy;
    const data = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.resume,
        image: article.caption,
        datePublished: article.postOn,
        articleSection: article.category?.name,
        author: author && {"@type": "Person", name: `${author.firstname} ${author.lastname}`},
        publisher: {"@type": "Organization", name: SITE_NAME},
    };
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default async function Page({params} : Props){
    const request = await extractData(params);
    if(request.error) return <Oups/>;
    const {themes, article, sections, similars} = request.data;
    const lazySections = sections.map((section : {id: string; html: string}, index : number) => (
        index < INITIAL_SECTION_COUNT ? section : {id: section.id, html: ""}
    ));

    return (
        <>
            <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2806045651142292" crossOrigin="anonymous"/>
            <script type="application/ld+json" dangerouslySetInnerHTML={{__html: toJsonLd(article)}}/>
            <Reading
                themes={themes}
                article={{...article, content: ""}}
                sections={lazySections}
                similars={similars.map((similar : any) => ({...similar, content: ""}))}
            />
        </>
    );
}
