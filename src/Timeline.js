import { assignLanes } from "./assignLanes.js";
import { daysBetween, formatDate } from "./util/date_util.js";

function Timeline({ items }) {
  const lanes = assignLanes(items);

  const allDates = items.flatMap((item) => [
    new Date(item.start),
    new Date(item.end),
  ]);

  const tempMinDate = new Date(Math.min(...allDates));
  const tempMaxDate = new Date(Math.max(...allDates));

  const minDate = new Date(
    tempMinDate.getFullYear(),
    tempMinDate.getMonth(),
    1,
  );
  const maxDate = new Date(
    tempMaxDate.getFullYear(),
    tempMaxDate.getMonth() + 1,
    0,
  );

  const totalDays = daysBetween(minDate, maxDate) + 1;
  const daysArray = Array.from({ length: totalDays }, (_, i) => i);

  const months = [];
  let current = new Date(minDate);

  while (current <= maxDate) {
    const monthStart = new Date(current);
    const monthEnd = new Date(current.getFullYear(), current.getMonth() + 1, 0);
    const startCol = daysBetween(minDate, monthStart) + 1;
    const endCol = daysBetween(minDate, monthEnd) + 2;

    months.push({
      label: monthStart.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      startCol,
      endCol,
    });
    current.setMonth(current.getMonth() + 1);
  }

  return (
    <div className="w-full overflow-x-auto bg-white border border-slate-200 rounded-xl shadow-lg scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100">
      <div
        className="grid relative min-w-max"
        style={{
          gridTemplateColumns: `repeat(${totalDays}, 45px)`,
          "--total-days": totalDays,
        }}
      >
        <div className="contents">
          {months.map((month) => (
            <div
              key={month.label}
              className="sticky top-0 z-50 py-3 px-2 bg-slate-50 border-r border-b border-slate-200 text-slate-600 text-[11px] font-bold
               tracking-wider text-center capitalize"
              style={{
                gridColumn: `${month.startCol} / ${month.endCol}`,
                gridRow: "1",
              }}
            >
              {month.label}
            </div>
          ))}
        </div>

        <div className="contents">
          {daysArray.map((day) => (
            <div
              key={day}
              className={`border-r border-slate-50 z-0 ${
                day % 7 === 0 ? "bg-slate-50/50 border-slate-200" : ""
              }`}
              style={{
                gridColumn: `${day + 1} / span 1`,
                gridRow: `2 / ${lanes.length + 2}`,
              }}
            />
          ))}
        </div>

        {lanes.map((lane, laneIndex) => (
          <div key={laneIndex} className="contents">
            {lane.map((item) => {
              const startCol = daysBetween(minDate, new Date(item.start)) + 1;
              const endCol = daysBetween(minDate, new Date(item.end)) + 2;
              return (
                <div
                  key={item.id}
                  className="relative min-w-max z-20 my-1.5 mx-0.5 h-11 flex items-center bg-linear-to-r 
                  from-blue-500 to-blue-700 text-white rounded-md shadow-sm border border-white/10 hover:brightness-110 
                  hover:-translate-y-0.5 transition-all cursor-pointer overflow-hidden group"
                  style={{
                    gridColumn: `${startCol} / ${endCol}`,
                    gridRow: laneIndex + 2,
                  }}
                  title={`${item.name} (${item.start} - ${item.end})`}
                >
                  <div className="flex flex-col px-3 truncate ">
                    <span className="text-[13px] font-bold truncate leading-tight">
                      {item.name}
                    </span>
                    <span className="text-[10px] opacity-90 font-medium">
                      {formatDate(item.start)} — {formatDate(item.end)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
