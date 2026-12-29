const COLUMNS = 12
const WIDTH = 320
const HEIGHT = 180
const MARGIN = 16
const GAP = 8

/** A small drawing of where a dashboard's widgets sit. layouts: WidgetLayout[] */
export default function LayoutThumbnail({ layouts, tone = 'accent' }) {
  const rows = Math.max(1, ...layouts.map(({ y, height }) => y + height))
  const cellWidth = (WIDTH - 2 * MARGIN + GAP) / COLUMNS
  const cellHeight = (HEIGHT - 2 * MARGIN + GAP) / rows

  return (
    <svg
      className="thumb"
      style={{ '--tone': `var(--${tone})` }}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      aria-hidden="true"
    >
      {layouts.map(({ x, y, width, height }, index) => {
        const left = MARGIN + x * cellWidth
        const top = MARGIN + y * cellHeight
        return (
          <g key={index}>
            <rect
              className="thumb-block"
              x={left}
              y={top}
              width={width * cellWidth - GAP}
              height={Math.max(4, height * cellHeight - GAP)}
              rx="5"
            />
            <rect
              className="thumb-tone"
              x={left + 7}
              y={top + 7}
              width={(width * cellWidth - GAP) * 0.35}
              height="4"
              rx="2"
            />
          </g>
        )
      })}
    </svg>
  )
}
