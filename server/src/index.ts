
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import { 
  loginInputSchema,
  createUserInputSchema,
  updateUserInputSchema,
  userFilterSchema,
  createJamaahInputSchema,
  updateJamaahInputSchema,
  jamaahFilterSchema
} from './schema';

// Import handlers
import { login, getCurrentUser } from './handlers/auth';
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { updateUser } from './handlers/update_user';
import { deleteUser } from './handlers/delete_user';
import { createJamaah } from './handlers/create_jamaah';
import { getJamaah } from './handlers/get_jamaah';
import { getJamaahById } from './handlers/get_jamaah_by_id';
import { updateJamaah } from './handlers/update_jamaah';
import { deleteJamaah } from './handlers/delete_jamaah';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Auth endpoints
  login: publicProcedure
    .input(loginInputSchema)
    .mutation(({ input }) => login(input)),

  getCurrentUser: publicProcedure
    .input(z.string())
    .query(({ input }) => getCurrentUser(input)),

  // User management endpoints (Administrator only)
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),

  getUsers: publicProcedure
    .input(userFilterSchema.optional())
    .query(({ input }) => getUsers(input)),

  updateUser: publicProcedure
    .input(updateUserInputSchema)
    .mutation(({ input }) => updateUser(input)),

  deleteUser: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteUser(input)),

  // Jamaah management endpoints
  createJamaah: publicProcedure
    .input(createJamaahInputSchema)
    .mutation(({ input }) => createJamaah(input, 1)), // TODO: Get current user ID from context

  getJamaah: publicProcedure
    .input(jamaahFilterSchema.optional())
    .query(({ input }) => getJamaah(input)),

  getJamaahById: publicProcedure
    .input(z.number())
    .query(({ input }) => getJamaahById(input)),

  updateJamaah: publicProcedure
    .input(updateJamaahInputSchema)
    .mutation(({ input }) => updateJamaah(input, 1)), // TODO: Get current user ID from context

  deleteJamaah: publicProcedure
    .input(z.number())
    .mutation(({ input }) => deleteJamaah(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();
