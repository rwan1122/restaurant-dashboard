type SummaryCardProps = {
  label: string
  value: string
  note?: string
  tone?: 'netural' | 'positive'
}

export function SummaryCard({label, value, note, tone}: SummaryCardProps){
  const noteClass = tone === 'positive'? 'text-emerald-600': 'text-slate-500';

  return(
    <div className="bg-white rounded-xl p-5 min-w-3xs">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
      <p className={`${noteClass} text-xs`}>{note}</p>
    </div>
  )
}