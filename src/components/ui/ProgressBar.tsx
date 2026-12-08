
interface Props {
  value: number
  total: number
}

export default function ProgressBar({ value, total }: Props) {
  const percentage = Math.round((value / total) * 100)

  return (
    <div>
      <p className="mb-1.5">
        <strong>
          {value} de {total}
        </strong>{' '}
        passos concluídos {value === total && <span aria-hidden="true">🏆</span>}
      </p>
      <div
        className="h-[0.9rem] overflow-hidden rounded-full bg-primary-light"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuetext={`${value} de ${total} passos concluídos`}
      >
        <div className="h-full rounded-[inherit] bg-linear-to-r from-primary to-orange-600 transition-[width] duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)]" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}
