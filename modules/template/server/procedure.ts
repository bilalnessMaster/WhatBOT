import { baseProcedure, createTRPCRouter } from "@/trpc/init";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { Variable } from "lucide-react";


export const TemplateRouter = createTRPCRouter({
    createTemplate: baseProcedure.input(z.object({
        name: z
            .string()
            .min(5, "Bug title must be at least 5 characters.")
            .max(32, "Bug title must be at most 32 characters."),
        body: z.string(),
        variables: z
            .string().refine((val) => {
                try {
                    JSON.parse(val)
                    return true
                } catch {
                    return false
                }
            }, { message: "Invalid JSON format" }),
        image: z.string()
    })).mutation(async ({ ctx, input }) => {
        const template = await ctx.db.template.create({
            data: {
                id: Math.random() * 129,
                name: input.name,
                body: input.body,
                Image: input.image,
                variables: JSON.parse(input.variables),
                hasButton: false,
                created_at: new Date(),
                updated_at: new Date()
            }
        })
        if (template.id) {
            return { message: "Template has been create Succesfully" }
        } else {
            throw new TRPCError({
                code: "BAD_REQUEST",
                message: "Something went wrong make sure your typing everything correctly"
            })
        }
    })
}) 