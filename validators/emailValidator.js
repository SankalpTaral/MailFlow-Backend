import { z } from 'zod';


const emailSchema = z.object({
  recipient: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
});

console.log(emailSchema.shape);
export default emailSchema;

