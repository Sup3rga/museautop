import { NextRequest, NextResponse } from "next/server";
import Wayto from "@/server/controller/wayto";

const SLUG_PATTERN = /^[\p{L}\p{N}_-]{1,255}$/u;
const SECTION_ID_PATTERN = /^section-[1-9]\d{0,2}$/;
const MAX_SECTION_IDS = 20;

type RouteContext = { params: Promise<{ slug: string }> };

function parseSectionIds(rawIds: string | null): string[] | null {
    const ids = rawIds?.split(",") ?? [];
    const isValid = ids.length > 0
        && ids.length <= MAX_SECTION_IDS
        && ids.every((id) => SECTION_ID_PATTERN.test(id));
    return isValid ? ids : null;
}

export async function GET(request: NextRequest, context: RouteContext) {
    const { slug } = await context.params;
    const ids = parseSectionIds(request.nextUrl.searchParams.get("ids"));
    if (!SLUG_PATTERN.test(slug) || ids === null) {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const sections = await Wayto.getArticleSections(slug, ids);
    if (sections === null) {
        return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }
    return NextResponse.json({ sections });
}
