import Fastify from "fastify";
import {SCHEMA_VERSION} from "@ghost-user/shared";
import { mockRuns } from "./mockRun";

const app = Fastify();

app.post<{Body: {persona_id: string}}>("/runs", async (request,reply) => {
    const run = mockRuns.find(r => r.persona_id === request.body?.persona_id);
    if(!run) {
        return reply.code(400).send({error: "Invalid persona"});
    }
    return {
        run_id: run.run_id,
        status: run.status
    };
});

app.get<{Params: {id: string}}>("/runs/:id", async (request,reply) => {
    const run = mockRuns.find(r => r.run_id === request.params.id);
    if(!run) {
        return reply.code(404).send({error: "not found"});
    }
    return run;
});
await app.listen({ 
    port: Number(process.env.PORT ?? 3000),
    host: "0.0.0.0"
});

console.log("Schema version:", SCHEMA_VERSION);