import { NextRequest } from "next/server";
import { z } from "zod";
import Wayto from "@/server/controller/wayto";
import { handleReport } from "../request";

const querySchema = z.object({
    period: z.enum(["hourly", "daily", "monthly"]).default("daily"),
});

export async function GET(request: NextRequest) {
    return handleReport(request, querySchema, ({ period }) =>
        Wayto.getVisitorAnalytics(period),
    );
}
