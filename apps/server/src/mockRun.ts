import { SCHEMA_VERSION } from "@ghost-user/shared";
import type { Run } from "@ghost-user/shared";

export const mockRun: Run = {
    schema_version: SCHEMA_VERSION,
    run_id: "run_mock",
    report_id: "rep_mock",
    target: {
        url: "https://ghost-shop.example/",
        goal: "Reach checkout",
        allowed_domains: ["ghost-shop.example"]
    },

    persona_id: "alex",
    status: "success",
    started_at: "2026-12-27T00:00:00Z",
    duration_ms:1000,
    steps: [],
    stuck_points:[],
    summary: "Reached checkout successfully.",
    metrics: {
        steps: 0,
        llm_calls: 0,
        cost_usd: 0
    }
};