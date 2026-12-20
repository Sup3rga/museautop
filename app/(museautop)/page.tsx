import Home from "@/ui/site/pages/home";
import Ressources from "@/ui/utils/Ressources";
import Wayto from "@/server/controller/wayto";

export default async function HomePage() {
  const {data} = await Wayto.getHomeSummary()
  return (
    <>
      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2806045651142292" crossOrigin="anonymous"/>
      <Home {...data}/>
    </>
  );
}
