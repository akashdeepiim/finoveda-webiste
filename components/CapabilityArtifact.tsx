import type { Service } from "@/lib/content";
import { capabilitySignals } from "@/lib/capabilitySignals";

function LinePlot({ values }: { values: number[] }) {
  const points = values
    .map((value, index) => {
      const x = 4 + (index / Math.max(values.length - 1, 1)) * 92;
      const y = 76 - value * 0.62;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg className="artifact-line" viewBox="0 0 100 82" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="signal-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity=".24" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="artifact-grid-line" d="M0 18H100M0 42H100M0 66H100" />
      <polygon points={`4,78 ${points} 96,78`} fill="url(#signal-fill)" />
      <polyline points={points} />
      {values.map((value, index) => {
        const x = 4 + (index / Math.max(values.length - 1, 1)) * 92;
        const y = 76 - value * 0.62;
        return <circle key={index} cx={x} cy={y} r="1.6" />;
      })}
    </svg>
  );
}

function BarPlot({ values }: { values: number[] }) {
  return (
    <div className="artifact-bars" aria-hidden="true">
      {values.map((value, index) => <i key={index} style={{ height: `${value}%` }} />)}
    </div>
  );
}

function StepPlot({ values, labels }: { values: number[]; labels: string[] }) {
  return (
    <div className="artifact-steps" aria-hidden="true">
      {values.map((value, index) => (
        <div key={labels[index]}>
          <span><i style={{ width: `${value}%` }} /></span>
          <small>{labels[index]}</small>
        </div>
      ))}
    </div>
  );
}

function RadialPlot({ values, labels }: { values: number[]; labels: string[] }) {
  return (
    <div className="artifact-radial" aria-hidden="true">
      <svg viewBox="0 0 90 90">
        <circle className="radial-track" cx="45" cy="45" r="34" pathLength="100" />
        <circle className="radial-value" cx="45" cy="45" r="34" pathLength="100" strokeDasharray={`${values[0]} 100`} />
        <text x="45" y="42" textAnchor="middle">{values[0]}</text>
        <text className="radial-percent" x="45" y="55" textAnchor="middle">INDEX</text>
      </svg>
      <div>{values.slice(0, 4).map((value, index) => <span key={labels[index]}><i style={{ opacity: Math.max(.28, value / 100) }} />{labels[index]}<b>{value}</b></span>)}</div>
    </div>
  );
}

export function CapabilityArtifact({ service, compact = false }: { service: Service; compact?: boolean }) {
  const signal = capabilitySignals[service.slug];

  return (
    <div className={`capability-artifact capability-artifact--${signal.mode} ${compact ? "is-compact" : ""}`}>
      <div className="artifact-head">
        <span><i />{signal.eyebrow}</span>
        <small>Illustrative view</small>
      </div>
      <div className="artifact-metrics">
        <div><strong>{signal.primary}</strong><span>{signal.primaryLabel}</span></div>
        <div><strong>{signal.secondary}</strong><span>{signal.secondaryLabel}</span></div>
      </div>
      <div className="artifact-plot">
        {signal.mode === "line" && <LinePlot values={signal.series} />}
        {signal.mode === "bars" && <BarPlot values={signal.series} />}
        {signal.mode === "steps" && <StepPlot values={signal.series} labels={signal.axis} />}
        {signal.mode === "radial" && <RadialPlot values={signal.series} labels={signal.axis} />}
      </div>
      {signal.mode !== "steps" && <div className="artifact-axis">{signal.axis.map((item) => <span key={item}>{item}</span>)}</div>}
      {!compact && <div className="artifact-note"><span>{signal.note}</span><b>FV / {service.number}</b></div>}
    </div>
  );
}
