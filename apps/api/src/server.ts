import Fastify from "fastify";
import attestationsRoutes from "./routes/attestations";

const app = Fastify({ logger: true });

app.register(attestationsRoutes, { prefix: "/attestations" });

app.listen({ port: 3000 }, () => {
  console.log("API running on http://localhost:3000");
});
