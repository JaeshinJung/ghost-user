import Fastify from "fastify";
import {SCHEMA_VERSION} from "@ghost-user/shared";
import { mockRun } from "./mockRun";

const app = Fastify();

app.post("/runs", async () => {
    return mockRun;
});

app.get<{Params: {id: string}}>("/runs/:id", async (request,reply) => {
    if(request.params.id !== mockRun.run_id){
        return reply.code(404).send({error: "not found"});
    }

    return mockRun;
});

await app.listen({ 
    port: Number(process.env.PORT ?? 3000),
    host: "0.0.0.0"
});

console.log("Schema version:", SCHEMA_VERSION);