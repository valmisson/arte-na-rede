import type { HowToStep } from '../../types'
import { card } from '../../utils/styles'

export default function HowToList({ items }: { items: HowToStep[] }) {
  return (
    <ol className="grid gap-4">
      {items.map((item, i) => (
        <li key={item.title} className="relative grid grid-cols-[2.5rem_1fr] gap-3 not-last:before:absolute not-last:before:top-11 not-last:before:-bottom-4 not-last:before:left-[1.2rem] not-last:before:border-l-3 not-last:before:border-dotted not-last:before:border-primary not-last:before:opacity-40">
          <div aria-hidden="true">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-lg font-extrabold text-white">{i + 1}</span>
          </div>
          <div className={`${card} [&_h3]:mb-1.5`}>
            <h3>
              <span aria-hidden="true">{item.emoji}</span> {item.title}
            </h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
