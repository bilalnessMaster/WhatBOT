import { z } from 'zod';
import { baseProcedure, createTRPCRouter } from '../init';
import { TemplateRouter } from '@/modules/template/server/procedure';

export const appRouter = createTRPCRouter({
    template: TemplateRouter
});

// export type definition of API
export type AppRouter = typeof appRouter;