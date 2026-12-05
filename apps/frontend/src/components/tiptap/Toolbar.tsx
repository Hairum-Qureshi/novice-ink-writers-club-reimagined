import {
	FaBold,
	FaItalic,
	FaStrikethrough,
	FaQuoteRight,
	FaList,
	FaListOl,
	FaChevronDown,
	FaCheck,
	FaUnderline
} from "react-icons/fa";
import { Editor } from "@tiptap/react";
import { useState } from "react";

interface TipTapEditorToolbarProps {
	editor: Editor;
}

export default function TipTapEditorToolbar({
	editor
}: TipTapEditorToolbarProps) {
	const [showTextSizes, setTextSizes] = useState(false);
	const [currentTextSizeChosen, setCurrentTextSizeChosen] = useState("Body");

	return (
		<div className="flex items-center">
			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				onClick={() => editor.chain().focus().toggleBold().run()}
				disabled={!editor.can().chain().focus().toggleBold().run()}
				title="Bold"
			>
				<FaBold
					className={`p-1 mt-2 ${
						editor.isActive("bold") ? "text-sky-500" : "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Italic"
				onClick={() => editor.chain().focus().toggleItalic().run()}
				disabled={!editor.can().chain().focus().toggleItalic().run()}
			>
				<FaItalic
					className={`p-1 mt-2 ${
						editor.isActive("italic") ? "text-sky-500" : "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Strikethrough"
				onClick={() => editor.chain().focus().toggleStrike().run()}
				disabled={!editor.can().chain().focus().toggleStrike().run()}
			>
				<FaStrikethrough
					className={`p-1 mt-2 ${
						editor.isActive("strike") ? "text-sky-500" : "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Underline"
				onClick={() => editor.chain().focus().toggleUnderline().run()}
				disabled={!editor.can().chain().focus().toggleUnderline().run()}
			>
				<FaUnderline
					className={`p-1 mt-2 ${
						editor.isActive("underline")
							? "text-sky-500"
							: "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Quote"
				onClick={() => editor.chain().focus().toggleBlockquote().run()}
				disabled={!editor.can().chain().focus().toggleBlockquote().run()}
			>
				<FaQuoteRight
					className={`p-1 mt-2 ${
						editor.isActive("blockquote")
							? "text-sky-500"
							: "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Bullet list"
				onClick={() => editor.chain().focus().toggleBulletList().run()}
				disabled={!editor.can().chain().focus().toggleBulletList().run()}
			>
				<FaList
					className={`p-1 mt-2 ${
						editor.isActive("bulletList")
							? "text-sky-500"
							: "hover:text-slate-500"
					}`}
				/>
			</button>

			<button
				className="text-slate-600 ml-3 hover:cursor-pointer text-base"
				title="Numbered list"
				onClick={() => editor.chain().focus().toggleOrderedList().run()}
				disabled={!editor.can().chain().focus().toggleOrderedList().run()}
			>
				<FaListOl
					className={`p-1 mt-2 ${
						editor.isActive("orderedList")
							? "text-sky-500"
							: "hover:text-slate-500"
					}`}
				/>
			</button>

			<span
				className="mt-1 ml-4 w-2/12 text-slate-600 hover:cursor-pointer text-base flex items-center"
				onClick={() => setTextSizes(!showTextSizes)}
			>
				{currentTextSizeChosen}

				<span className="ml-auto hover:text-slate-500">
					<FaChevronDown />
				</span>

				{showTextSizes && (
					<div className="bg-black z-10 font-bold border border-zinc-700 py-3 px-2 h-auto absolute top-32 rounded-md text-sm text-white shadow-[0_0_10px_rgba(255,255,255,0.4)]">
						<h2
							className="text-xl mb-1 flex items-center hover:cursor-pointer"
							onClick={e => {
								e.stopPropagation();
								setCurrentTextSizeChosen("Heading");
								setTextSizes(false);
								editor.chain().focus().toggleHeading({ level: 1 }).run();
							}}
						>
							<span className="mr-6">Heading</span>

							{currentTextSizeChosen === "Heading" && (
								<span className="ml-auto text-base">
									<FaCheck />
								</span>
							)}
						</h2>

						<h3
							className="text-lg mb-1 flex items-center hover:cursor-pointer"
							onClick={e => {
								e.stopPropagation();
								setCurrentTextSizeChosen("Subheading");
								setTextSizes(false);
								editor.chain().focus().toggleHeading({ level: 3 }).run();
							}}
						>
							<span className="mr-6">Subheading</span>

							{currentTextSizeChosen === "Subheading" && (
								<span className="ml-auto text-base">
									<FaCheck />
								</span>
							)}
						</h3>

						<p
							className="text-base flex items-center hover:cursor-pointer"
							onClick={e => {
								e.stopPropagation();
								setCurrentTextSizeChosen("Body");
								setTextSizes(false);
								editor.chain().focus().setParagraph().run();
							}}
						>
							<span className="mr-6">Body</span>

							{currentTextSizeChosen === "Body" && (
								<span className="ml-auto text-base">
									<FaCheck />
								</span>
							)}
						</p>
					</div>
				)}
			</span>

			<span className="flex items-center ml-auto text-base text-slate-500 mr-3">
				{editor.getText().length} Characters
			</span>
		</div>
	);
}
