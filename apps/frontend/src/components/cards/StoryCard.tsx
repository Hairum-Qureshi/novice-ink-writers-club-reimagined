import type { Genre } from "@repo/shared-types";
import { MdArrowOutward } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

export default function StoryCard({
	authorName,
	title,
	storyId,
	description,
	datePosted,
	genre,
	isModerator,
	isEditor,
	isLegacyStory,
	isOwner
}: {
	authorName: string;
	title: string;
	storyId: string;
	description: string;
	datePosted: string;
	genre: Genre;
	isModerator: boolean;
	isEditor: boolean;
	isLegacyStory: boolean;
	isOwner: boolean;
}) {
	const isStaff = isModerator || isEditor;

	const canEdit = isLegacyStory ? isOwner : isStaff;

	const canDelete = isLegacyStory ? isOwner : isModerator;

	const showLegacyNotice = isLegacyStory && isStaff && !isOwner;

	return (
		<article className="group border-b border-green-800/60 px-2 py-8">
			<div>
				<p className="text-xs tracking-widest w-full text-green-300/60">
					{datePosted}
					{isLegacyStory && (
						<div className="flex justify-end">
							<span className="inline-flex items-center gap-1 rounded-full border border-yellow-400/40 px-2 py-1 text-xs tracking-normal text-yellow-400/80">
								<FaStar aria-hidden="true" />
								Legacy story
							</span>
						</div>
					)}
				</p>
				<div className="flex items-center">
					<h3 className="font-alike-angular text-2xl text-white/90 transition-colors group-hover:text-green-200 md:text-3xl">
						{title}
					</h3>

					{(canEdit || canDelete) && (
						<div className="flex ml-auto space-x-3">
							{canEdit && (
								<button className="hover:text-green-400 transition-colors hover:cursor-pointer">
									<FaEdit className="text-green-200" />
								</button>
							)}

							{canDelete && (
								<button className="hover:text-red-400 transition-colors hover:cursor-pointer">
									<MdDelete className="text-red-400 text-lg" />
								</button>
							)}
						</div>
					)}
				</div>

				<p className="max-w-3xl font-alike-angular text-sm leading-relaxed text-white/65">
					{description}
				</p>

				<div className="flex items-center justify-between pt-3">
					<span className="text-sm text-white/50 font-alike-angular">
						By {authorName}
					</span>

					<Link
						to={`/genre/${genre}/${storyId}/read`}
						className="text-sm text-green-200 transition-colors hover:text-white"
					>
						Read story <MdArrowOutward className="inline-block ml-1" />
					</Link>
				</div>
				{showLegacyNotice && (
					<div className="flex items-center space-x-1 my-3">
						<FaLock className="text-yellow-400/80" />
						<span className="text-xs text-yellow-400/80">
							Only the original author can modify this legacy story.
						</span>
					</div>
				)}
			</div>
		</article>
	);
}
