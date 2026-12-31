import Fastify from "fastify";
import {SCHEMA_VERSION} from "@ghost-user/shared";
import {chromium} from "playwright";

const app = Fastify();

app.get("/screenshot", async (request, reply) => {
    const browser = await chromium.launch();

    try{
        const page = await browser.newPage();
        await page.goto("https://example.com");

        const screenshot = await page.screenshot();

        return reply.type("image/png").send(screenshot);
    }finally {
        await browser.close();
    }
});

await app.listen({ 
    port: Number(process.env.PORT ?? 3000),
    host: "0.0.0.0"
});

console.log("Schema version:", SCHEMA_VERSION);