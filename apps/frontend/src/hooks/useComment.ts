import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";
import type { EditComment200Item } from "../api/generated/models";
import {
	getGetCommentsQueryKey,
	useDeleteComment,
	useGetComments
} from "../api/generated/endpoints/comments/comments";

export default function useComment() {
	const { storyId } = useParams<{ storyId: string }>();
	const queryClient = useQueryClient();

	const getComments = useGetComments(storyId ?? "", {
		query: { enabled: !!storyId }
	});

	const invalidateComments = () => {
		const [prefix, suffix] = getGetCommentsQueryKey("__contentId__")[0].split(
			"__contentId__"
		);
		return queryClient.invalidateQueries({
			predicate: query => {
				const key = query.queryKey;
				return (
					key.length === 1 &&
					typeof key[0] === "string" &&
					key[0].startsWith(prefix) &&
					key[0].endsWith(suffix)
				);
			}
		});
	};

	const createComment = useMutation({
		mutationFn: async (comment: string) => {
			if (!storyId)
				throw new Error("A story ID is required to create a comment");
			if (!comment.trim()) throw new Error("Comment cannot be empty");
			if (comment.length > 500)
				throw new Error("Comment cannot exceed 500 characters");

			await api.post(`/api/comments/${storyId}/new`, {
				comment
			});
		},
		onSuccess: () => {
			invalidateComments();
		}
	});

	const editComment = useMutation({
		mutationFn: async ({
			commentId,
			comment
		}: {
			commentId: string;
			comment: string;
		}) => {
			if (!comment.trim()) throw new Error("Comment cannot be empty");
			if (comment.length > 500)
				throw new Error("Comment cannot exceed 500 characters");

			const { data } = await api.patch<EditComment200Item[]>(
				`/api/comments/${commentId}/edit`,
				{ comment }
			);
			return data;
		},
		onSuccess: () => {
			invalidateComments();
		}
	});

	const deleteComment = useDeleteComment({
		mutation: {
			onSuccess: () => {
				invalidateComments();
			}
		}
	});

	return { getComments, createComment, editComment, deleteComment };
}
