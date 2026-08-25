export default function ProgressTracker({ steps, size = 'large' }) {
  return (
    <div className={`progress-tracker ${size}`}>
      {steps.map((step, i) => {
        const isDone = step.done
        const isCurrent = !isDone && step.current
        return (
          <div className="track-unit" key={step.label}>
            {i > 0 && (
              <div className={`track-line${isDone || isCurrent ? ' done' : ''}`} />
            )}
            <div className={`track-step${isDone ? ' done' : ''}${isCurrent ? ' current' : ''}`}>
              <span>{isDone ? '✓' : i + 1}</span>
              <strong>{step.label}</strong>
              {step.date && <small>{step.date}</small>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
