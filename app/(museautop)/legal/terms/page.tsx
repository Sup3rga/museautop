import type {Metadata} from "next";
import LegalDocument from "@/ui/site/partials/legal-document";
import Ressources from "@/ui/utils/Ressources";

export const metadata: Metadata = {
    title: "Conditions d'utilisation",
    description: "Les règles qui encadrent l'utilisation du site.",
};

const sections = [
    {
        id: "objet",
        title: "Objet",
        text: "Ces conditions encadrent l'accès au site et la consultation de ses articles et punchlines. En utilisant le site, vous les acceptez.",
    },
    {
        id: "acces",
        title: "Accès au site",
        text: "La consultation du site est libre et ne demande aucun compte. Les frais de connexion à internet restent à votre charge.\nL'accès peut être interrompu pour des raisons de maintenance ou de sécurité.",
    },
    {
        id: "propriete",
        title: "Propriété intellectuelle",
        text: "Les contenus publiés restent la propriété de leurs auteurs respectifs. Les extraits de chansons cités appartiennent à leurs ayants droit.\nToute reproduction au-delà de la courte citation avec mention de la source nécessite une autorisation préalable. Partager le lien d'une page est autorisé.",
    },
    {
        id: "retrait",
        title: "Demande de retrait",
        text: "Si vous estimez qu'un contenu porte atteinte à vos droits, écrivez à musautop5@gmail.com en précisant la page concernée et la nature de votre demande.",
    },
    {
        id: "usage",
        title: "Usage acceptable",
        text: "Il est interdit de perturber le fonctionnement du site, de tenter d'accéder à des zones réservées ou d'utiliser le site à des fins illicites.\nIl est également interdit de gonfler artificiellement les compteurs de vues ou de mentions « j'aime ».",
    },
    {
        id: "liens",
        title: "Liens externes",
        text: "Le site peut renvoyer vers des services tiers. Nous ne contrôlons pas leur contenu ni leurs pratiques.",
    },
    {
        id: "responsabilite",
        title: "Responsabilité",
        text: "Les contenus sont fournis à titre d'information. Nous ne garantissons ni l'absence d'erreurs ni la disponibilité permanente du site.",
    },
    {
        id: "modification",
        title: "Modification des conditions",
        text: "Ces conditions peuvent être modifiées. La version en ligne est celle qui s'applique.",
    },
];

export default function TermsPage() {
    return (
        <LegalDocument
            title="Conditions d'utilisation"
            intro={`Les règles d'utilisation de ${Ressources.getProjectName()}.`}
            sections={sections}
        />
    );
}
