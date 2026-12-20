import { NextRequest } from "next/server";
import { z } from "zod";
import Wayto from "@/server/controller/wayto";
import { handleReport } from "../request";

const querySchema = z.object({
    metric: z.enum(["views", "likes", "dislikes", "visites"]).default("views"),
    limit: z.coerce.number().int().min(1).max(50).default(10),
});

export async function GET(request: NextRequest) {
    return handleReport(request, querySchema, ({ metric, limit }, branch) =>
        Wayto.getArticlePerformance(branch, metric, limit),
    );
}
