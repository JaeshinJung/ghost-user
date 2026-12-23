import Fastify from "fastify";
import {SCHEMA_VERSION} from "@ghost-user/shared";

const app = Fastify();

await app.listen({ port: 3000 });

console.log("Schema version:", SCHEMA_VERSION);