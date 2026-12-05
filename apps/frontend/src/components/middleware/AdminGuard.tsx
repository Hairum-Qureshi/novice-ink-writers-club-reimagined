import { Navigate, Outlet } from "react-router-dom";
import NotFound from "../../pages/NotFound";
import { useAuthStore } from "../../stores/auth.store";
import { Role } from "@repo/shared-types";
import useGenre from "../../hooks/useGenre";

export default function AdminGuard() {
	const user = useAuthStore(state => state.user);
	const { getPublishedStoryContent } = useGenre();

	if (!user) return <Navigate to="/" />;

	const isModerator =
		user.role === Role.ADMIN ||
		user.role === Role.PRESIDENT ||
		user.role === Role.VICE_PRESIDENT;
	const isEditor = user.role === Role.EDITOR;
	const storyQuery = getPublishedStoryContent;

	if (storyQuery.isPending) return null;
	if (storyQuery.isError || !storyQuery.data) return <NotFound />;

	const isLegacyAuthor =
		storyQuery.data.isLegacyStory &&
		storyQuery.data.author?.id === user.id;
	const canEdit = storyQuery.data.isLegacyStory
		? isLegacyAuthor
		: isModerator || isEditor;

	if (!canEdit) return <NotFound />;

	return <Outlet />;
}
