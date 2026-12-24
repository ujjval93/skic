import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prismaClientSingleton = () => {
  const limit = Number(process.env.SKIC_DB_POOL_SIZE);
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
    max: Number.isInteger(limit) && limit > 0 ? limit : 5,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
  });
  return new PrismaClient({ adapter });
};

// Share one bounded pool across route bundles in this Node process.
const shared = globalThis as typeof globalThis & { skicPrisma?: PrismaClient };
const prisma = shared.skicPrisma ??= prismaClientSingleton();
export default prisma;
