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

	const currentTextSizeChosen = editor.isActive("heading", { level: 1 })
		? "Heading"
		: editor.isActive("heading", { level: 3 })
			? "Subheading"
			: "Body";

	const formattingButtons = [
		{
			title: "Bold",
			icon: FaBold,
			active: editor.isActive("bold"),
			action: () => editor.chain().focus().toggleBold().run(),
			disabled: !editor.can().chain().focus().toggleBold().run()
		},
		{
			title: "Italic",
			icon: FaItalic,
			active: editor.isActive("italic"),
			action: () => editor.chain().focus().toggleItalic().run(),
			disabled: !editor.can().chain().focus().toggleItalic().run()
		},
		{
			title: "Underline",
			icon: FaUnderline,
			active: editor.isActive("underline"),
			action: () => editor.chain().focus().toggleUnderline().run(),
			disabled: !editor.can().chain().focus().toggleUnderline().run()
		},
		{
			title: "Strikethrough",
			icon: FaStrikethrough,
			active: editor.isActive("strike"),
			action: () => editor.chain().focus().toggleStrike().run(),
			disabled: !editor.can().chain().focus().toggleStrike().run()
		}
	];

	const blockButtons = [
		{
			title: "Quote",
			icon: FaQuoteRight,
			active: editor.isActive("blockquote"),
			action: () => editor.chain().focus().toggleBlockquote().run(),
			disabled: !editor.can().chain().focus().toggleBlockquote().run()
		},
		{
			title: "Bullet list",
			icon: FaList,
			active: editor.isActive("bulletList"),
			action: () => editor.chain().focus().toggleBulletList().run(),
			disabled: !editor.can().chain().focus().toggleBulletList().run()
		},
		{
			title: "Numbered list",
			icon: FaListOl,
			active: editor.isActive("orderedList"),
			action: () => editor.chain().focus().toggleOrderedList().run(),
			disabled: !editor.can().chain().focus().toggleOrderedList().run()
		}
	];

	const textSizes = [
		{
			label: "Heading",
			className: "text-xl font-semibold",
			action: () => editor.chain().focus().setHeading({ level: 1 }).run()
		},
		{
			label: "Subheading",
			className: "text-lg font-medium",
			action: () => editor.chain().focus().setHeading({ level: 3 }).run()
		},
		{
			label: "Body",
			className: "text-sm",
			action: () => editor.chain().focus().setParagraph().run()
		}
	];

	return (
		<div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#2a4030] bg-[#15271a] px-3 py-2">
			{/* Text size selector */}
			<div className="relative">
				<button
					type="button"
					className="flex min-w-32 items-center justify-between gap-3 rounded-md px-3 py-2 text-sm text-[#d4e3d6] transition-colors hover:cursor-pointer hover:bg-[#243b2a]"
					onClick={() => setTextSizes(!showTextSizes)}
					aria-expanded={showTextSizes}
				>
					{currentTextSizeChosen}

					<FaChevronDown
						className={`text-xs text-[#9bb4a0] transition-transform ${
							showTextSizes ? "rotate-180" : ""
						}`}
					/>
				</button>

				{showTextSizes && (
					<div className="absolute left-0 top-full z-20 mt-2 w-48 rounded-lg border border-[#344a39] bg-[#1b3021] p-1.5 shadow-xl shadow-black/30">
						<p className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-[#819b87]">
							Text style
						</p>

						{textSizes.map(({ label, className, action }) => (
							<button
								key={label}
								type="button"
								className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors hover:cursor-pointer ${className} ${
									currentTextSizeChosen === label
										? "bg-[#294b32] text-green-300"
										: "text-[#d4e3d6] hover:bg-[#243b2a]"
								}`}
								onClick={() => {
									action();
									setTextSizes(false);
								}}
							>
								{label}

								{currentTextSizeChosen === label && (
									<FaCheck className="text-xs text-green-300" />
								)}
							</button>
						))}
					</div>
				)}
			</div>

			{/* Divider */}
			<div className="mx-1 h-6 w-px bg-[#344a39]" />

			{/* Formatting and block controls */}
			{[formattingButtons, blockButtons].map((group, index) => (
				<div key={index} className="flex items-center gap-1">
					{index > 0 && <div className="mr-2 h-6 w-px bg-[#344a39]" />}

					{group.map(({ title, icon: Icon, active, action, disabled }) => (
						<button
							key={title}
							type="button"
							title={title}
							aria-label={title}
							aria-pressed={active}
							onClick={action}
							disabled={disabled}
							className={`flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 ${
								active
									? "bg-[#294b32] text-green-300"
									: "text-[#c5d6c8] hover:bg-[#243b2a] hover:text-white"
							}`}
						>
							<Icon />
						</button>
					))}
				</div>
			))}

			{/* Character count */}
			<span className="ml-auto whitespace-nowrap px-2 text-xs tabular-nums text-[#819b87] font-alike-angular">
				{editor.getText().length.toLocaleString()} characters
			</span>
		</div>
	);
}
