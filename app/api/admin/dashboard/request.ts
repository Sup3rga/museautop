import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import Wayto from "@/server/controller/wayto";
import code from "@/server/utils/ResponseCode";

const credentialsSchema = z.object({
    cmid: z.coerce.number().int().positive(),
    cmtk: z.string().min(1).max(512),
    bhid: z.coerce.number().int().positive(),
});

function errorResponse(error: string, status: number) {
    return NextResponse.json({ error }, { status });
}

/** Authenticates the manager, validates the query string, then runs the report. */
export async function handleReport<Query>(
    request: NextRequest,
    querySchema: z.ZodType<Query>,
    report: (query: Query, branch: number) => Promise<unknown>,
) {
    const credentials = credentialsSchema.safeParse({
        cmid: request.headers.get("x-manager-id"),
        cmtk: request.headers.get("x-manager-token"),
        bhid: request.headers.get("x-branch-id"),
    });
    if (!credentials.success) {
        return errorResponse("Authentication required", 401);
    }
    const query = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
    if (!query.success) {
        return errorResponse("Invalid request", 400);
    }
    try {
        const access = await Wayto.authorizeReports(credentials.data);
        if (access === code.LOGOUT) return errorResponse("Authentication required", 401);
        if (access !== code.SUCCESS) return errorResponse("Forbidden", 403);
        const data = await report(query.data, credentials.data.bhid);
        return NextResponse.json({ data }, { headers: { "Cache-Control": "no-store" } });
    } catch (error) {
        console.error("[Dashboard report]", error);
        return errorResponse("Internal error", 500);
    }
}
