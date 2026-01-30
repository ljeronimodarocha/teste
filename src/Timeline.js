import React from 'react'
import { assignLanes } from './assignLanes.js'

const MS_PER_DAY = 1000 * 60 * 60 * 24

const daysBetween = (start, end) =>
  Math.floor((end.getTime() - start.getTime()) / MS_PER_DAY)

function Timeline({ items }) {
  const lanes = assignLanes(items)

  const allDates = items.flatMap(item => [
    new Date(item.start),
    new Date(item.end)
  ])

  const minDate = new Date(Math.min(...allDates))
  const maxDate = new Date(Math.max(...allDates))

  const totalDays = daysBetween(minDate, maxDate) + 1

  /* ---------------- MONTH HEADER ---------------- */

  const months = []
  let current = new Date(minDate.getFullYear(), minDate.getMonth(), 1)

  while (current <= maxDate) {
    const monthStart = new Date(current)
    const monthEnd = new Date(current.getFullYear(), current.getMonth() + 1, 0)

    const startCol = Math.max(daysBetween(minDate, monthStart), 0) + 1
    const endCol = Math.min(daysBetween(minDate, monthEnd), totalDays) + 2

    months.push({
      label: monthStart.toLocaleDateString('pt-BR', {
        month: 'short',
        year: 'numeric'
      }),
      startCol,
      endCol
    })

    current.setMonth(current.getMonth() + 1)
  }

  /* ---------------- RENDER ---------------- */

  return (
    <div className="w-full overflow-x-auto mt-5">

      {/* MONTH HEADER */}
      <div
        className="grid border-b text-sm font-semibold"
        style={{ gridTemplateColumns: `repeat(${totalDays}, minmax(32px, 1fr))` }}
      >
        {months.map(month => (
          <div
            key={month.label}
            className="text-center border-r py-2 "
            style={{ gridColumn: `${month.startCol} / ${month.endCol}` }}
          >
            {month.label}
          </div>
        ))}
      </div>

      <div className="space-y-2 mt-3">
        {lanes.map((lane, laneIndex) => (
          <div
            key={laneIndex}
            className="grid h-10 gap-1 border-b border-[#ccc] w-full"
            style={{ gridTemplateColumns: `repeat(${totalDays}, 1fr)` }}
          >
            {lane.map(item => {
              
              const startCol = daysBetween(minDate, new Date(item.start)) + 1
              console.log(startCol);
              
              const endCol = daysBetween(minDate, new Date(item.end)) + 2
              console.log(endCol);
              return (
                <div
                  key={item.id}
                  className="bg-blue-500 text-white text-sm px-2 py-1 rounded truncate min-w-max"
                  style={{
                    gridColumn: `${startCol} / ${endCol}`
                  }}
                  title={`${item.name} (${item.start} - ${item.end})`}
                >
                  {item.name}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Timeline
