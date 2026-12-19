"use client"

import { useEffect } from "react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Underline from "@tiptap/extension-underline"
import Link from "@tiptap/extension-link"
import Highlight from "@tiptap/extension-highlight"
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Highlighter,
  Code,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Undo,
  Redo,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type BlogDescriptionEditorProps = {
  value: string
  onChange: (html: string) => void
  error?: string
}

export function BlogDescriptionEditor({
  value,
  onChange,
  error,
}: BlogDescriptionEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Highlight.configure({ multicolor: false }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-primary underline underline-offset-4 cursor-pointer",
        },
      }),
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: cn(
          "min-h-[220px] w-full rounded-b-md border border-t-0 border-input bg-background px-4 py-3 text-sm text-foreground",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "[&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-foreground",
          "[&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground",
          "[&_h3]:mb-1.5 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground",
          "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-foreground",
          "[&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:text-foreground",
          "[&_blockquote]:my-2 [&_blockquote]:border-l-4 [&_blockquote]:border-border [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-muted-foreground",
          "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground",
          "[&_mark]:rounded-xs [&_mark]:bg-amber-200/80 [&_mark]:px-1 [&_mark]:text-foreground"
        ),
      },
    },
  })

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "")
    }
  }, [value, editor])

  const handleSetLink = () => {
    if (!editor) return
    const previousUrl = editor.getAttributes("link").href || ""
    const url = window.prompt("Enter URL", previousUrl)
    if (url === null) return
    if (url.trim() === "") {
      editor.chain().focus().unsetLink().run()
      return
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run()
  }

  const getBlockType = () => {
    if (!editor) return "paragraph"
    if (editor.isActive("heading", { level: 1 })) return "h1"
    if (editor.isActive("heading", { level: 2 })) return "h2"
    if (editor.isActive("heading", { level: 3 })) return "h3"
    return "paragraph"
  }

  const handleBlockTypeChange = (val: string) => {
    if (!editor) return
    if (val === "paragraph") {
      editor.chain().focus().setParagraph().run()
    } else if (val === "h1") {
      editor.chain().focus().toggleHeading({ level: 1 }).run()
    } else if (val === "h2") {
      editor.chain().focus().toggleHeading({ level: 2 }).run()
    } else if (val === "h3") {
      editor.chain().focus().toggleHeading({ level: 3 }).run()
    }
  }

  if (!editor) return null

  return (
    <div className="w-full space-y-2">
      <Label className="text-sm font-medium text-foreground">
        Description <span className="text-destructive">*</span>
      </Label>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 rounded-t-md border border-input bg-muted/40 px-2.5 py-2">
        <select
          aria-label="Text style"
          value={getBlockType()}
          onChange={(e) => handleBlockTypeChange(e.target.value)}
          className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium text-foreground shadow-xs focus:ring-2 focus:ring-ring focus:outline-none"
        >
          <option value="paragraph">Paragraph</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
        </select>

        <div className="mx-1 h-5 w-px bg-border" />

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("bold") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("bold") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleBold().run()}
          aria-label="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("italic") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("italic") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          aria-label="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("underline") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("underline") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          aria-label="Underline"
        >
          <UnderlineIcon className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("strike") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("strike") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          aria-label="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("highlight") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("highlight") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          aria-label="Highlight"
        >
          <Highlighter className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("code") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("code") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleCode().run()}
          aria-label="Inline Code"
        >
          <Code className="h-4 w-4" />
        </Button>

        <div className="mx-1 h-5 w-px bg-border" />

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("bulletList") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("bulletList") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          aria-label="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("orderedList") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("orderedList") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          aria-label="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("blockquote") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("blockquote") && "bg-accent text-accent-foreground"
          )}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          aria-label="Quote"
        >
          <Quote className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant={editor.isActive("link") ? "secondary" : "ghost"}
          className={cn(
            "h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground",
            editor.isActive("link") && "bg-accent text-accent-foreground"
          )}
          onClick={handleSetLink}
          aria-label="Insert Link"
        >
          <LinkIcon className="h-4 w-4" />
        </Button>

        <div className="mx-1 h-5 w-px bg-border" />

        <Button
          type="button"
          size="icon"
          variant="ghost"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          aria-label="Undo"
        >
          <Undo className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          size="icon"
          variant="ghost"
          className="h-8 w-8 text-foreground hover:bg-accent hover:text-accent-foreground"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          aria-label="Redo"
        >
          <Redo className="h-4 w-4" />
        </Button>
      </div>

      {/* Editable Content Area */}
      <EditorContent editor={editor} />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}