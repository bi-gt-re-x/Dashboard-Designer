import WidgetHeader from './WidgetHeader.jsx'

export default function TableWidget({ widget }) {
  const { columns = [], rows = [] } = widget.data ?? {}

  // TODO: sort by a column when its heading is clicked.
  return (
    <>
      <WidgetHeader title={widget.title} />
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
