import React from 'react';
import Link from "next/link";
import Ressources from "../utils/Ressources";
import Url from "../utils/Url";

type ThumbnailProps = {
    title: string;
    caption?: string;
    subtitle?: string;
    date?: string;
    className?: string;
    skeleton?: boolean;
    draftMode?: boolean;
};

type Person = { firstname: string; lastname: string };

type PreviewProps = {
    id?: number | string;
    title?: string;
    caption?: string;
    text?: string;
    date?: string;
    slug?: string | boolean;
    className?: string;
    skeleton?: boolean;
    adminMod?: boolean;
    category?: { name: string };
    stats?: { views: number; likes: number; dislikes: number };
    createdBy?: Person;
    modifiedBy?: Person | null;
};

function DraftThumbnail({ title, caption, subtitle, className = '' }: ThumbnailProps) {
    const image = caption ? { backgroundImage: `url(${JSON.stringify(caption)})` } : undefined;
    return (
        <figure className={`flex w-full items-center gap-3 sm:w-72 ${className}`}>
            <div style={image} className="flex h-20 w-28 shrink-0 items-center justify-center rounded-md bg-gray-200 bg-cover bg-center text-center text-xs text-gray-500">
                {caption ? null : 'Sans vignette'}
            </div>
            <figcaption className="min-w-0">
                <span className="line-clamp-2 font-heading text-sm font-bold text-accent">{title || "Le titre de l'article"}</span>
                <span className="block truncate text-xs text-gray-500">{subtitle ?? 'Aucune catégorie'}</span>
                <span className="block text-xs font-medium text-[#e67e22]">Brouillon</span>
            </figcaption>
        </figure>
    );
}

export default class ArticleThumbnail extends React.Component<ThumbnailProps>{

    render() {
        if (this.props.draftMode) return <DraftThumbnail {...this.props} />;
        return (
            <div
                className={
                    "ui-container ui-size-fluid article-thumb ui-unwrap "+
                    this.props.className + " "+
                    (this.props.skeleton ? 'skeleton' : '')
                }
            >
                <div className="ui-element ui-size-6 ui-fluid-height ui-image image ui-vertical-top" style={{
                    backgroundImage: 'url('+this.props.caption+')'
                }}>
                </div>
                <div className="ui-container ui-unwrap ui-column ui-size-6 metadata">
                    <div className="ui-element ui-size-fluid title">{this.props.title}</div>
                    <div className="ui-element ui-size-fluid subtitle">{this.props.subtitle}</div>
                    <div className="ui-element ui-size-fluid date">{this.props.date}</div>
                </div>
            </div>
        );
    }
}

export class ArticlePreview extends React.Component<PreviewProps>{
    renderAdmin(){
        let {
            title, caption, category,
            stats, createdBy, modifiedBy
        } = this.props as Required<PreviewProps>;
        return (
            <div className="flex w-full">
                <div className="ui-container ui-size-fluid ui-vertical-center">
                    {
                        !caption ? null :
                            <div className="ui-container bg-cover h-[100px] w-2/5 lg:w-1/6 rounded-sm" style={{
                                backgroundImage: 'url('+caption+')'
                            }}/>
                    }
                    <div className={"ui-container metadata flex! gap-2"}>
                        <div className="ui-container ui-size-fluid title ui-vertical-center">
                            {title}
                            <span className="ui-element category">{category.name}</span>
                        </div>
                        <div className="ui-container ui-size-fluid else ui-vertical-center">
                            <span className="ui-element">{createdBy.firstname+ ' ' +createdBy.lastname}</span>
                        </div>
                        {
                            !modifiedBy ? null :
                            <div className="ui-container ui-size-fluid else ui-vertical-center">
                                <label className="ui-element">Modifié par :</label>
                                <span className="ui-element">{modifiedBy.firstname+ ' ' +modifiedBy.lastname}</span>
                            </div>
                        }
                        <div className="ui-container ui-size-fluid grid stats ui-vertical-center">
                            <div className="ui-container item ui-vertical-center ui-unwrap">
                                <span className="ui-element label">{stats.views}</span>
                                vues
                            </div>
                            <div className="dot"/>
                            <div className="ui-container item ui-vertical-center ui-unwrap">
                                <span className="ui-element label">{stats.likes}</span>
                                J'aime
                            </div>
                            <div className="dot"/>
                            <div className="ui-container item ui-vertical-center ui-unwrap">
                                <span className="ui-element label">{stats.dislikes}</span>
                                Je n'aime pas
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    renderClient(){
        let {title, caption, text, date, skeleton} = this.props
        return (
            <>
                <h1 className="ui-element ui-size-fluid">{title}</h1>
                <p className="ui-element ui-size-fluid text">
                    {text}
                </p>
                <div className="ui-element ui-size-fluid ui-image caption ui-image-first" style={{
                    backgroundImage: 'url('+caption+')'
                }}/>
                <div className="ui-element date">
                    {skeleton ? '' : Ressources.getDateString(date)}
                </div>
            </>
        )
    }

    render() {
        let {className, skeleton,id,adminMod, slug=false} = this.props;
        const link = /^(?:\/cmgr)?\/(writing|draft)/.test(Url.get()) ? Ressources.setupRef('/writing/new/'+id) : '/articles/'+id+'/'+slug;
        return (
            <Link href={skeleton ? '' : link} className={
                "ui-container ui-size-fluid article-preview "+
                className + " " +
                (skeleton ? 'skeleton' : '')
            }>
                {adminMod ? this.renderAdmin() : this.renderClient()}
            </Link>
        );
    }
}