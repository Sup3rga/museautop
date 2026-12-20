import Wayto from "@/server/controller/wayto";
import ArticlesPage from "@/ui/site/pages/articles";
import type {Metadata} from "next";

export const metadata : Metadata = {
    title: "Articles",
    description: "Retrouvez les actualités de la culture musicale ici, chez nous et bien mieux qu'ailleurs !"
}
type PageProps = {searchParams: Promise<{theme?: string}>};

export default async function Page({searchParams} : PageProps){
    const {theme = ""} = await searchParams;
    const {data} = await Wayto.getArticlesPageData();
    return <ArticlesPage key={theme} initialTheme={theme} {...data}/>
}