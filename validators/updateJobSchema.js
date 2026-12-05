import { z } from "zod";

const updateJobSchema = z.object({
    recipient: z.string().email().optional(),
    subject: z.string().min(1).optional(),
    message: z.string().min(1).optional()
}).strict().refine(
    (data) => Object.keys(data).length > 0,
    { message: "Provide at least one field to update" }
);

export default updateJobSchema;