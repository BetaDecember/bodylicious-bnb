export function SectionLabel({
  number,
  title,
  classNameOverride,
}: {
  number: string
  title: string
  classNameOverride?: string
}) {
  return (
    <p className={classNameOverride ?? "text-xs font-bold text-sage tracking-widest uppercase mb-5"}>
      § {number} &mdash; {title}
    </p>
  )
}