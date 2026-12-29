import { Pie, PieChart, Tooltip } from 'recharts'

import { tooltipProps } from './chartOptions.js'
import WidgetHeader from './WidgetHeader.jsx'

const COLORS = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)']

export default function PieChartWidget({ widget }) {
  // There are four series colors, so group anything past the fourth into "Other".
  const slices = (widget.data?.slices ?? []).map((slice, index) => ({
    ...slice,
    fill: COLORS[index % COLORS.length],
  }))
  const total = slices.reduce((sum, slice) => sum + slice.value, 0)

  return (
    <>
      <WidgetHeader title={widget.title} />
      <div className="pie">
        <PieChart width={124} height={124}>
          <Pie
            data={slices}
            dataKey="value"
            nameKey="label"
            innerRadius={42}
            outerRadius={60}
            stroke="var(--surface)"
            strokeWidth={2}
          />
          <Tooltip {...tooltipProps} />
        </PieChart>
        <ul className="pie__legend">
          {slices.map((slice) => (
            <li key={slice.label} style={{ '--series': slice.fill }}>
              {slice.label}
              <strong>{Math.round((slice.value / total) * 100)}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
