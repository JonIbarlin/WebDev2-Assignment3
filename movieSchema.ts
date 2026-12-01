import { z } from "zod"

export const schema = z.object({
    title: z
        .string("Please enter a title"),

    actors: z
        .string("At least one cast")
        .regex(/^[^,]+(?:,[^,]+)*$/, "Actor/Actress names separated by comma \",\""),

    year: z
        .string()
        .min(1, "Year is required")
        .regex(/^\d+$/, "Year must contain only digits")
        .refine((val) => Number(val) <= new Date().getFullYear(), {
            message: "Year cannot be larger than the current year",
        })

})

export type schemaType = z.infer<typeof schema>;