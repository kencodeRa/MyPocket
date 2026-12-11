import { Context } from "hono"
import * as z from "zod";
import { email } from "zod/mini";

const loginSchema = z.object({
    email: z.string(),
    password: z.string().min(8, "Minimum of 8 characters")
})
type LogInTypeSchema = z.infer<typeof loginSchema>;

export const loginController = async (c: Context) =>{
    const body = await c.req.json().catch(() => null)
    const result = loginSchema.safeParse(body);

    if(!result.success){
        return c.json({error: z.flattenError(result.error).fieldErrors})
    }
}