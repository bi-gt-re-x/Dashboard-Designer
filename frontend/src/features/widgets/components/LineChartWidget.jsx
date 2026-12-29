import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { axisProps, CHART_HEIGHT, tooltipProps } from './chartOptions.js'
import WidgetHeader from './WidgetHeader.jsx'

export default function LineChartWidget({ widget }) {
  const { points = [], unit } = widget.data ?? {}

  return (
    <>
      <WidgetHeader title={widget.title} />
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        <AreaChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="label" {...axisProps} />
          <YAxis width={34} allowDecimals={false} {...axisProps} />
          <Tooltip {...tooltipProps} />
          <Area
            dataKey="value"
            name={unit}
            stroke="var(--accent)"
            strokeWidth={2}
            fill="var(--accent)"
            fillOpacity={0.1}
          />
        </AreaChart>
      </ResponsiveContainer>
    </>
  )
}
