import type {Metadata} from "next";
import LegalDocument from "@/ui/site/partials/legal-document";
import Ressources from "@/ui/utils/Ressources";

export const metadata: Metadata = {
    title: "Politique de confidentialité",
    description: "Les données collectées sur le site et l'usage qui en est fait.",
};

const sections = [
    {
        id: "responsable",
        title: "Qui est responsable",
        text: "Museautop, à Cap-Haïtien (Haïti), est responsable des données traitées sur ce site. Vous pouvez nous écrire à museautop@gmail.com.",
    },
    {
        id: "donnees",
        title: "Données collectées",
        text: "Lors de votre visite, nous enregistrons un identifiant aléatoire, la date de votre dernier passage et le nombre de vos visites.\nNous comptons également les consultations des articles et des punchlines, ainsi que les mentions « j'aime » données aux punchlines. La lecture du site ne demande aucun compte.",
    },
    {
        id: "finalites",
        title: "Pourquoi nous les utilisons",
        text: "Ces données servent à mesurer la fréquentation du site, à afficher le nombre de vues et de mentions « j'aime », et à répondre aux messages que vous nous envoyez.",
    },
    {
        id: "cookies",
        title: "Cookies",
        text: "L'identifiant aléatoire est conservé dans un cookie nommé « clientuid », pendant un an. Il sert à mesurer la fréquentation du site.\nVous pouvez le supprimer ou le bloquer depuis les réglages de votre navigateur.",
    },
    {
        id: "contact",
        title: "Formulaire de contact",
        text: "Lorsque vous nous écrivez, les informations que vous saisissez (prénom, nom, adresse e-mail, sujet et message) sont utilisées pour traiter votre demande et vous répondre.\nNe nous transmettez pas d'informations sensibles par ce formulaire.",
    },
    {
        id: "partage",
        title: "Partage des données",
        text: "Nous ne vendons pas vos données. Elles peuvent être traitées par les prestataires techniques nécessaires au fonctionnement du site, ou communiquées lorsque la loi l'exige.",
    },
    {
        id: "droits",
        title: "Vos droits",
        text: "Selon la législation applicable, vous pouvez demander l'accès à vos données, leur rectification ou leur suppression.\nAdressez votre demande à museautop@gmail.com.",
    },
    {
        id: "evolution",
        title: "Évolution de cette politique",
        text: "Cette politique peut être mise à jour. La date en haut de page indique la dernière version.",
    },
];

export default function PrivacyPage() {
    return (
        <LegalDocument
            title="Politique de confidentialité"
            intro={`Comment ${Ressources.getProjectName()} traite vos données.`}
            sections={sections}
        />
    );
}
