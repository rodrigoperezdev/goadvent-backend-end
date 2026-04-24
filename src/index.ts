import { env } from "./config/env";
import { createApp } from "./app";
import { prisma } from "./config/prisma";

async function main() {
  await prisma.$connect();
  const app = await createApp();

  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
    console.log(`REST docs: http://localhost:${env.PORT}/docs`);
    console.log(`GraphQL:   http://localhost:${env.PORT}/graphql`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
