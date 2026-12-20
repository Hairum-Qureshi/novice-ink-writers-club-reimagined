import { z } from "zod";

export const commentSchema = z.object({
	id: z.string(),
	storyId: z.string(),
	authorId: z.string(),
	content: z.string(),
	createdAt: z.string(),
	updatedAt: z.string()
});

export const changedCommentsSchema = z.array(commentSchema);

export const commentsWithAuthorsSchema = z.array(
	commentSchema.extend({
		author: z.object({
			id: z.string(),
			firstName: z.string(),
			lastName: z.string(),
			profilePicture: z.string()
		})
	})
);
