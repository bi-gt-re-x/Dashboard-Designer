import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { axisProps, CHART_HEIGHT, tooltipProps } from './chartOptions.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function BarChartWidget({ widget }) {
  const { points = [], unit } = widget.data ?? {}

  // TODO: filter the points by settings.range.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        <BarChart data={points} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis width={34} allowDecimals={false} {...axisProps} />
          <Tooltip cursor={{ fill: 'var(--surface-hover)' }} {...tooltipProps} />
          <Bar
            dataKey="value"
            name={unit}
            fill="var(--accent)"
            maxBarSize={28}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </>
  )
}
