import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";
import { producer } from "./config/kafka.js";

async function startServer() {
  await producer.connect();
  console.log("✅ Kafka producer connected");

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 }
  });

  console.log(`🚀 API running at ${url}`);
}

startServer().catch((err) => {
  console.error("❌ Server failed to start", err);
  process.exit(1);
});
