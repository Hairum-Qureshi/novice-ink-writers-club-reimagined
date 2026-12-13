import { useNavigate } from "react-router-dom";
import NotFound from "./NotFound";
import useGenre from "../hooks/useGenre";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaSave } from "react-icons/fa";
import TipTapEditor from "../components/tiptap/TipTapEditor";

export default function EditContent() {
	const navigate = useNavigate();
	const { getPublishedStoryContent } = useGenre();

	if (!getPublishedStoryContent?.data) return <NotFound />;

	// TODO - I think the toolbar's selection highlight might not be working

	return (
		<main className="min-h-[calc(100vh-5rem)] bg-[#0d1a10] px-5 py-10 text-white">
			<div className="mx-auto max-w-6xl">
				<div className="w-full relative flex items-center mb-10">
					<button
						onClick={() => {
							if (
								confirm(
									"Are you sure you want to go back? Unsaved changes will be lost."
								)
							)
								navigate(-1);
						}}
						className="flex items-center gap-2 text-sm hover:cursor-pointer text-green-200/70 transition-colors hover:text-green-200"
					>
						<FaArrowLeftLong />
						Go Back
					</button>

					<h2 className="absolute left-1/2 -translate-x-1/2 text-xl text-yellow-400/90 font-alike-angular">
						Edit Your Content
					</h2>
					<button
						onClick={() => {
							alert("TBD");
						}}
						className="flex items-center gap-2 text-sm hover:bg-green-700 active:bg-green-900 text-green-200/70 transition-colors hover:text-green-200 ml-auto border border-green-200/70 rounded-md bg-green-800/30 hover:cursor-pointer px-3 py-1"
					>
						<FaSave />
						Save Changes
					</button>
				</div>
				<header className="mx-auto max-w-3xl pb-12 text-center">
					<input
						type="text"
						className="w-full text-center text-4xl font-alike-angular text-white/95 bg-transparent focus:outline-none"
						defaultValue={getPublishedStoryContent?.data?.title}
					/>
				</header>
				<article className="mx-auto w-3/4 h-auto border-t border-green-800/60 pt-12">
					<div className="space-y-6 font-serif text-lg leading-[1.9] text-white/85">
						<TipTapEditor
							content={getPublishedStoryContent?.data?.content || ""}
						/>
					</div>
				</article>
			</div>
		</main>
	);
}
