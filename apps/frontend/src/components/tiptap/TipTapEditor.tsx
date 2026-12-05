import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Toolbar from "./Toolbar";

export default function TipTapEditor({ content }: { content: string }) {
	const editor = useEditor({
		extensions: [StarterKit, Underline],
		editorProps: {
			attributes: {
				class: "focus:outline-none h-full"
			}
		},
		content
	});

	if (!editor) return null;

	return (
		<div className="w-full h-full">
			<Toolbar editor={editor} />
			<div
				className="text-white mt-3 leading-5 border border-green-800/60 rounded-md h-auto overflow-y-auto
                [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4
                [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mb-4
                [&_p]:mb-2
                [&_blockquote]:pl-4 [&_blockquote]:border-l-4 [&_blockquote]:border-green-500 [&_blockquote]:italic [&_blockquote]:text-green-400
                [&_ul]:list-disc [&_ul]:pl-6
                [&_ol]:list-decimal [&_ol]:pl-6
                [&_li]:mb-1"
			>
				<EditorContent
					editor={editor}
					className="flex-1 h-full p-8 leading-7"
				/>
				{/* make sure to keep the className */}
			</div>
		</div>
	);
}
