import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  Strikethrough,
  Underline,
  Undo,
  Redo,
  Link as LinkIcon,
  Image as ImageIcon,
  Table as TableIcon,
  Quote,
  Code,
  Palette,
} from "lucide-react";
import { Toggle } from "../ui/toggle";
import { Editor } from "@tiptap/react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

export default function MenuBar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt("Nhập URL ảnh:");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Nhập URL:", previousUrl);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().setLink({ href: url }).run();
  };

  const setColor = () => {
    const currentColor = editor.getAttributes("textStyle").color;
    const color = window.prompt("Nhập mã màu (VD: red, #ff0000):", currentColor || "#000000");
    if (color) {
      editor.chain().focus().setColor(color).run();
    }
  };

  const toolGroups = [
    // Text formatting group
    [
      {
        icon: <Bold className="size-4" />,
        onClick: () => editor.chain().focus().toggleBold().run(),
        pressed: editor.isActive("bold"),
        tooltip: "In đậm (Ctrl+B)",
      },
      {
        icon: <Italic className="size-4" />,
        onClick: () => editor.chain().focus().toggleItalic().run(),
        pressed: editor.isActive("italic"),
        tooltip: "In nghiêng (Ctrl+I)",
      },
      {
        icon: <Underline className="size-4" />,
        onClick: () => editor.chain().focus().toggleUnderline().run(),
        pressed: editor.isActive("underline"),
        tooltip: "Gạch chân (Ctrl+U)",
      },
      {
        icon: <Strikethrough className="size-4" />,
        onClick: () => editor.chain().focus().toggleStrike().run(),
        pressed: editor.isActive("strike"),
        tooltip: "Gạch ngang",
      },
      {
        icon: <Highlighter className="size-4" />,
        onClick: () => editor.chain().focus().toggleHighlight().run(),
        pressed: editor.isActive("highlight"),
        tooltip: "Đánh dấu",
      },
      {
        icon: <Palette className="size-4" />,
        onClick: setColor,
        pressed: !!editor.getAttributes("textStyle").color,
        tooltip: "Màu chữ",
      },
    ],
    // Heading group
    [
      {
        icon: <Heading1 className="size-4" />,
        onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        pressed: editor.isActive("heading", { level: 1 }),
        tooltip: "Tiêu đề 1",
      },
      {
        icon: <Heading2 className="size-4" />,
        onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        pressed: editor.isActive("heading", { level: 2 }),
        tooltip: "Tiêu đề 2",
      },
      {
        icon: <Heading3 className="size-4" />,
        onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
        pressed: editor.isActive("heading", { level: 3 }),
        tooltip: "Tiêu đề 3",
      },
    ],
    // Alignment group
    [
      {
        icon: <AlignLeft className="size-4" />,
        onClick: () => editor.chain().focus().setTextAlign("left").run(),
        pressed: editor.isActive({ textAlign: "left" }),
        tooltip: "Căn trái",
      },
      {
        icon: <AlignCenter className="size-4" />,
        onClick: () => editor.chain().focus().setTextAlign("center").run(),
        pressed: editor.isActive({ textAlign: "center" }),
        tooltip: "Căn giữa",
      },
      {
        icon: <AlignRight className="size-4" />,
        onClick: () => editor.chain().focus().setTextAlign("right").run(),
        pressed: editor.isActive({ textAlign: "right" }),
        tooltip: "Căn phải",
      },
    ],
    // Lists and blocks group
    [
      {
        icon: <List className="size-4" />,
        onClick: () => editor.chain().focus().toggleBulletList().run(),
        pressed: editor.isActive("bulletList"),
        tooltip: "Danh sách không thứ tự",
      },
      {
        icon: <ListOrdered className="size-4" />,
        onClick: () => editor.chain().focus().toggleOrderedList().run(),
        pressed: editor.isActive("orderedList"),
        tooltip: "Danh sách có thứ tự",
      },
      {
        icon: <Quote className="size-4" />,
        onClick: () => editor.chain().focus().toggleBlockquote().run(),
        pressed: editor.isActive("blockquote"),
        tooltip: "Trích dẫn",
      },
      {
        icon: <Code className="size-4" />,
        onClick: () => editor.chain().focus().toggleCodeBlock().run(),
        pressed: editor.isActive("codeBlock"),
        tooltip: "Khối mã",
      },
    ],
    // Media and links group
    [
      {
        icon: <LinkIcon className="size-4" />,
        onClick: setLink,
        pressed: editor.isActive("link"),
        tooltip: "Chèn liên kết",
      },
      {
        icon: <ImageIcon className="size-4" />,
        onClick: addImage,
        pressed: false,
        tooltip: "Chèn hình ảnh",
      },
      {
        icon: <TableIcon className="size-4" />,
        onClick: () =>
          editor
            .chain()
            .focus()
            .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
            .run(),
        pressed: editor.isActive("table"),
        tooltip: "Chèn bảng",
      },
    ],
    // History group
    [
      {
        icon: <Undo className="size-4" />,
        onClick: () => editor.chain().focus().undo().run(),
        pressed: false,
        tooltip: "Hoàn tác (Ctrl+Z)",
      },
      {
        icon: <Redo className="size-4" />,
        onClick: () => editor.chain().focus().redo().run(),
        pressed: false,
        tooltip: "Làm lại (Ctrl+Y)",
      },
    ],
  ];

  return (
    <TooltipProvider>
      <div className="border border-border rounded-md p-2 mb-2 bg-background flex flex-wrap gap-1 z-50 shadow-sm">
        {toolGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-1">
            {group.map((tool, toolIndex) => (
              <Tooltip key={toolIndex}>
                <TooltipTrigger asChild>
                  <Toggle
                    pressed={tool.pressed}
                    onPressedChange={tool.onClick}
                    className="h-8 w-8 p-0 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground hover:bg-muted transition-colors"
                    variant="outline"
                  >
                    {tool.icon}
                  </Toggle>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-xs">{tool.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            {groupIndex < toolGroups.length - 1 && (
              <div className="w-px h-6 bg-border mx-1" />
            )}
          </div>
        ))}
      </div>
    </TooltipProvider>
  );
}
