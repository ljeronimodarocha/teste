import React from 'react';
import {assignLanes} from './assignLanes.js';

function Timeline({ items }) {
  const lanes = assignLanes(items);

  const allDates = items.flatMap(item => [new Date(item.start), new Date(item.end)]);
  const minDate = new Date(Math.min(...allDates));
  const maxDate = new Date(Math.max(...allDates));
  const totalDaysInMilliseconds = (maxDate - minDate) / (1000 * 60 * 60 * 24);

  const months = [];
  let current = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
  while (current <= maxDate) {
    months.push(new Date(current));
    current.setMonth(current.getMonth() + 1);
  }

  return (
    <div className="timeline">
      {lanes.map((lane, laneIndex) => (
        <div key={laneIndex} className="lane">
          {lane.map(item => {
            const startDays = (new Date(item.start) - minDate) / (1000 * 60 * 60 * 24);
            const durationDays = (new Date(item.end) - new Date(item.start)) / (1000 * 60 * 60 * 24);
            const leftPercent = (startDays / totalDaysInMilliseconds) * 100;
            const widthPercent = (durationDays / totalDaysInMilliseconds) * 100;
            return (
              <div
                key={item.id}
                className="timeline-item"
                style={{
                  left: `${leftPercent}%`,
                  minWidth: "max-content",
                  width: `${widthPercent}%`,
                }}
                title={`${item.name} (${item.start} - ${item.end})`}
              >
               {/*  {item.name} */}
               {item.start} / {item.end}
              </div>
            );
          })}
        </div>
      ))}
      {months.map((monthDate, index) => {
        const daysFromMin = (monthDate - minDate) / (1000 * 60 * 60 * 24);
        const leftPercent = (daysFromMin / totalDaysInMilliseconds) * 100;
        return (
          <div key={`line-${index}`} className="vertical-line" style={{ left: `${leftPercent}%` }}></div>
        );
      })}
      <div className="date-axis">
        {months.map((monthDate, index) => {
          const daysFromMin = (monthDate - minDate) / (1000 * 60 * 60 * 24);
          const leftPercent = (daysFromMin / totalDaysInMilliseconds) * 100;
          return (
            <div key={index} className="date-label" style={{ left: `${leftPercent}%` }}>
              {monthDate.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Timeline;