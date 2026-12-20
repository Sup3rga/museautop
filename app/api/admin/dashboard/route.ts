import { NextRequest } from "next/server";
import { z } from "zod";
import Wayto from "@/server/controller/wayto";
import { handleReport } from "./request";

export async function GET(request: NextRequest) {
    return handleReport(request, z.object({}), (_query, branch) =>
        Wayto.getDashboardMetrics(branch),
    );
}
