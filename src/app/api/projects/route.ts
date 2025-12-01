import { NextResponse } from "next/server";
import { PROJECT_LIST, PROJECT_STATS } from "@/constants/projects";

export async function GET() {
    // In a real app you'd fetch from DB. Here we return the constants.
    return NextResponse.json({
        projects: PROJECT_LIST,
        stats: PROJECT_STATS,
    });
}
