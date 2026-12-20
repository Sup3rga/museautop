"use client";
import React from "react";
import {Icon} from "../../components/Header";
import Route from "../../utils/Route";
import Link from "../../components/Link";
import Writing from "./Writing";
import {AdminFab} from "../../../../components/admin/controls/admin-fab";
import Management from "../../utils/Management";
import Filter from "../../utils/Filter";
import AlertableComponent from "./AlertableComponent";
import {EmptyView} from "../widget/BlankLoader";

class Punchline extends AlertableComponent{
    render() {
        return (
            <Link href={'./studio/new/'+this.props.id}
                className="block overflow-hidden rounded-2xl border border-[#d9dbe4] bg-[#eeeef0] transition-shadow hover:shadow-lg"
            >
                <img className="aspect-square w-full object-contain"
                    src={this.props.caption}
                    alt=""
                />
            </Link>
        )
    }
}

export default class Studio extends AlertableComponent{

    constructor(props) {
        super(props);

        this.state = {
            ...super.getState(),
            category: 0,
            artist: 0,
            year: 0,
            categories: {},
            artists: {},
            years: {},
            punchlines: {},
            loading: true
        }
    }

    reload() {
        Management.getPunchlinesCategory().then(async (data)=>{
            const categories = {
                0: 'Toutes les catégories',
                ...Filter.toOptions(data, 'id', 'name')
            };
            const _data = await Management.getPunchlinesData();
            console.log('[Data]',_data);
            this.setState({
                categories,
                artists: {
                    0: 'Tous les artistes',
                    ...Filter.toOptions(_data.artists)
                },
                years: {
                    0: 'Toutes les années',
                    ...Filter.toOptions(_data.years)
                },
                punchlines: _data.data,
                loading: false
            });
        }).catch((message)=>{
            this.setReloadable(message);
        });
    }

    componentDidMount() {
        super.componentDidMount();
        this.reload();
    }

    render() {
        if(this.block = this.blockRender()) return this.block;
        const empty = (text="Aucune carte de punchline n'a été créée.")=>{
            console.log('Empty',text);
            return <div className="col-span-full">
                <EmptyView
                    icon={<Icon icon="id-card-alt"/>}
                    text={text}
                />
            </div>
        };
        let nbr = 0;
        return (
            <div className="flex h-full w-full flex-col gap-3 p-3 md:p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Writing.RenderSelect
                        label = "Catégorie"
                        value = {this.state.category}
                        onChange={(e)=>this.changeValue('category', e.target.value)}
                        list = {this.state.categories}
                    />
                    <Writing.RenderSelect
                        label = "Artiste"
                        value = {this.state.artist}
                        onChange={(e)=>this.changeValue('artist', e.target.value)}
                        list = {this.state.artists}
                    />
                    <Writing.RenderSelect
                        label = "Année"
                        value = {this.state.year}
                        onChange={(e)=>this.changeValue('year', e.target.value)}
                        list = {this.state.years}
                    />
                </div>
                <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 content-start gap-3 overflow-y-auto pb-20 sm:grid-cols-3 lg:grid-cols-4">
                    {
                        !this.state.punchlines.length ? empty() :
                        this.state.punchlines.map((data)=>{
                            if(
                                (this.state.category > 0 && this.state.category != data.category.id) ||
                                (this.state.year != 0 && this.state.year != data.year) ||
                                (this.state.artist != 0 && this.state.artist.toLowerCase() !== data.artist.toLowerCase())
                            ){
                                return null;
                            }
                            nbr++;
                            return <Punchline
                                id={data.slug}
                                key={data.id}
                                caption={data.card.path}
                            />
                        })
                    }
                    {
                        !nbr && this.state.punchlines.length ? empty("Aucune carte punchline trouvée !") : null
                    }
                </div>
                <AdminFab label="Créer" actions={[
                    {label: "Nouvelle punchline", icon: <Icon icon="pen"/>, onClick: ()=>Route.pushState('./studio/new')},
                    {label: "Catégorie", icon: <Icon icon="layer-group"/>, onClick: ()=>Route.pushState('./studio/category')}
                ]}/>
            </div>
        )
    }
}