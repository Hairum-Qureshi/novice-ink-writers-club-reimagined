import { z } from "zod";
import { Genre } from "../../enums/genres.js";

export const genreSchema = z.object({
	id: z.string(),
	description: z.string(),
	title: z.string(),
	genre: z.enum(Genre),
	authorId: z.string().nullable(),
	authorName: z.string(),
	isLegacyStory: z.boolean(),
	createdAt: z.string(),
	updatedAt: z.string()
});

export const genreListSchema = z.array(genreSchema);

export const userPublishedGenresSchema = z.array(
	z.object({
		id: z.string(),
		title: z.string(),
		genre: z.enum(Genre)
	})
);

export const publishedGenreContentSchema = z.object({
	title: z.string(),
	content: z.string(),
	authorName: z.string(),
	isLegacyStory: z.boolean(),
	author: z.object({
		id: z.string()
	}).nullable(),
	createdAt: z.string()
});
