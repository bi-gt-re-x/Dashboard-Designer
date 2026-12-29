/** Shared Recharts props, so every chart matches the design tokens. */
export const CHART_HEIGHT = 260

export const axisProps = {
  axisLine: false,
  tickLine: false,
  tick: { fill: 'var(--text-muted)', fontSize: 12 },
}

export const tooltipProps = {
  contentStyle: {
    border: '1px solid var(--border-strong)',
    borderRadius: 8,
    background: 'var(--surface-raised)',
  },
  itemStyle: { color: 'var(--text)' },
  labelStyle: { color: 'var(--text-muted)' },
}
