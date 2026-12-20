import { z } from "zod";

export const serverStatusSchema = z.object({
	status: z.string(),
	message: z.string(),
	timestamp: z.string(),
	uptime: z.number()
});
