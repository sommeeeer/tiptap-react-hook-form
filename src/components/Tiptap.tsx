'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';

interface TiptapProps {
  value?: string;
  onChange?: (html: string) => void;
}

const Tiptap = ({ value = '', onChange }: TiptapProps) => {
  console.log("TIPTAP RERENDER");
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    // Don't render immediately on the server to avoid SSR issues
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '4px',
        minHeight: '100px',
      }}
    >
      <EditorContent editor={editor} style={{ padding: '10px' }} />
    </div>
  );
};

export default Tiptap;
