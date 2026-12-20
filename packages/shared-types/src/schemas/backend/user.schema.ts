import { z } from "zod";

export const userSchema = z.object({
	id: z.string(),
	firstName: z.string(),
	lastName: z.string(),
	email: z.email(),
	role: z.string(),
	isVerified: z.boolean(),
	grade: z.string(),
	gender: z.string(),
	biography: z.string(),
	verificationCodeExpiry: z.string(),
	profilePicture: z.string(),
	isLegacyMember: z.boolean(),
	backdropImage: z.string(),
	createdAt: z.string(),
	updatedAt: z.string()
});

export const safeUserResponseSchema = userSchema.omit({
	verificationCodeExpiry: true
});

export const usersResponseSchema = z.array(safeUserResponseSchema);

export const deleteAccountResponseSchema = z.object({
	message: z.string()
});
