import Fastify from "fastify";
import {SCHEMA_VERSION} from "@ghost-user/shared";

const app = Fastify();

await app.listen({ 
    port: Number(process.env.PORT ?? 3000),
    host: "0.0.0.0"
});

console.log("Schema version:", SCHEMA_VERSION);