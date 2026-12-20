import { useParams } from "react-router-dom";
import {
	useGetGenre,
	useGetPublishedContentById,
	useGetPublishedUserContent
} from "../api/generated/endpoints/genres/genres";

export default function useGenre() {
	const { genre, storyId, userId } = useParams<{
		genre: string;
		storyId: string;
		userId: string;
	}>();

	const getAllPublishedStories = useGetGenre(genre ?? "", {
		query: { enabled: !!genre }
	});
	const getPublishedStoryContent = useGetPublishedContentById(storyId ?? "", {
		query: { enabled: !!genre && !!storyId }
	});
	const getAllPublishedUserContent = useGetPublishedUserContent(userId ?? "", {
		query: { enabled: !!userId }
	});

	return {
		getAllPublishedStories,
		getPublishedStoryContent,
		getAllPublishedUserContent
	};
}
