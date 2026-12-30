const TONES = ['bg-[#e98a4b]', 'bg-[#5b6a8c]', 'bg-[#8a5a44]', 'bg-[#3f7d78]', 'bg-[#7a5c8e]', 'bg-[#4c4a68]']

export function AuthorAvatar({ name, className = 'h-6 w-6 text-[11px]' }: { name: string; className?: string }) {
  let hash = 0
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold uppercase text-white ${TONES[hash % TONES.length]} ${className}`}>
      {name.charAt(0)}
    </span>
  )
}
