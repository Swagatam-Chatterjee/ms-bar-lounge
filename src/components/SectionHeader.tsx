interface SectionHeaderProps {
  label: string
  headline: string
  headlineClass?: string
  centered?: boolean
}

export default function SectionHeader({ label, headline, headlineClass = 'text-h1', centered = false }: SectionHeaderProps) {
  const alignment = centered ? 'text-center items-center' : ''

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <div className="flex items-center gap-4">
        <span className="block w-10 h-[1px] bg-[var(--gold)]" />
        <span className="text-caption uppercase text-[var(--gold)] tracking-[0.15em]">{label}</span>
      </div>
      <h2
        className={`font-display uppercase text-white ${headlineClass} whitespace-pre-line`}
        dangerouslySetInnerHTML={{ __html: headline.replace(/\//g, '<br/>') }}
      />
    </div>
  )
}
