import { useEffect, useRef } from 'react'
import { sanitizeHtml } from '../lib/sanitize.ts'

const TOOLS: { cmd: string; arg?: string; label: string; title: string }[] = [
  { cmd: 'bold', label: 'B', title: 'தடித்த எழுத்து · Bold' },
  { cmd: 'italic', label: 'I', title: 'சாய்வு · Italic' },
  { cmd: 'formatBlock', arg: 'h2', label: 'H2', title: 'தலைப்பு · Heading' },
  { cmd: 'formatBlock', arg: 'h3', label: 'H3', title: 'துணைத் தலைப்பு · Subheading' },
  { cmd: 'formatBlock', arg: 'p', label: '¶', title: 'பத்தி · Paragraph' },
  { cmd: 'insertUnorderedList', label: '• பட்டியல்', title: 'Bulleted list' },
  { cmd: 'insertOrderedList', label: '1. பட்டியல்', title: 'Numbered list' },
  { cmd: 'formatBlock', arg: 'blockquote', label: '❝', title: 'மேற்கோள் · Quote' },
  { cmd: 'createLink', label: 'இணைப்பு', title: 'Link' },
  { cmd: 'removeFormat', label: '⌫', title: 'வடிவம் நீக்கு · Clear formatting' },
]

/** Small dependency-free rich-text editor; output is sanitised HTML. */
export function RichTextEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const last = useRef('')
  useEffect(() => {
    if (ref.current && value !== last.current) {
      ref.current.innerHTML = sanitizeHtml(value)
      last.current = value
    }
  }, [value])
  const emit = () => {
    const html = sanitizeHtml(ref.current?.innerHTML ?? '')
    last.current = html
    onChange(html)
  }
  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus()
    if (cmd === 'createLink') {
      const url = window.prompt('இணைப்பு URL (https://…)')
      if (!url || !/^(https?:|mailto:|\/)/i.test(url)) return
      document.execCommand(cmd, false, url)
    } else {
      document.execCommand(cmd, false, arg)
    }
    emit()
  }
  return (
    <div className="rte">
      <div className="rte-tools" role="toolbar" aria-label="வடிவமைப்பு">
        {TOOLS.map((t) => (
          <button key={t.label} type="button" title={t.title} aria-label={t.title} onMouseDown={(e) => e.preventDefault()} onClick={() => exec(t.cmd, t.arg)}>{t.label}</button>
        ))}
      </div>
      <div
        ref={ref}
        className="rte-area article-body"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="கட்டுரை உள்ளடக்கம் · Article body"
        onInput={emit}
        onBlur={emit}
      />
    </div>
  )
}
