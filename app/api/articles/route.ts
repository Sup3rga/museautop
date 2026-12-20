import {NextRequest, NextResponse} from "next/server";
import {z} from "zod";
import ArticleArchive from "@/server/data/ArticleArchive";

const searchSchema = z.object({
    q: z.string().trim().max(100).default(""),
    theme: z.string().trim().max(100).default(""),
    offset: z.coerce.number().int().min(0).max(100000).default(0),
});

export async function GET(request: NextRequest) {
    const parsed = searchSchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
    if (!parsed.success) {
        return NextResponse.json({error: "Recherche invalide"}, {status: 400});
    }
    const {q, theme, offset} = parsed.data;
    try {
        return NextResponse.json(await ArticleArchive.getPage({query: q, theme, offset}));
    } catch (error) {
        console.error(error);
        return NextResponse.json({error: "Recherche indisponible"}, {status: 500});
    }
}
