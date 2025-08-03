import React, { useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Whisper, Popover, Badge } from "rsuite";
import "./styles.css";
import moment from "moment-timezone";
import { FilterContext } from "@/context/FilterContext";
import { useFetchSchedulesDaily } from "@/hooks/useSchedules";
import Loading from "../loader";

const SchedulingCalendar: React.FC = () => {
  const navigate = useNavigate();
  const { filters, setFilters } = useContext(FilterContext);
  const { loadingDailySchedules, dailySchedules, fetchScheduleDailyData } =
    useFetchSchedulesDaily();

  // Ref to track if the component has mounted
  const isMounted = useRef(false);

  useEffect(() => {
    if (!filters.startDate || !filters.endDate) return;
    fetchScheduleDailyData({
      offset: 0,
      limit: 50,
      startDate: filters.startDate,
      endDate: filters.endDate,
      center: filters.center?.map((el: any) => el.value),
      status: "pending",
    });
  }, [filters]);

  function renderCell(date: Date) {
    const data = dailySchedules
      .filter((el: any) => moment(el.date).isSame(date, "day")) // Filter by the specific date
      .flatMap((el: any) =>
        el?.slots.map((slEl: any) => ({
          date: el.date,
          ...slEl,
        }))
      );
    const displayList = data.slice(0, 2);

    if (data.length) {
      const moreCount = data.length - displayList.length;
      const moreItem = (
        <li key="more-item">
          <Whisper
            placement="top"
            trigger="click"
            speaker={
              <Popover>
                {data.map((item: any, index: number) => (
                  <p key={index}>
                    <b>{item.time}</b> - {item?.title}
                  </p>
                ))}
              </Popover>
            }
          >
            <a>{moreCount} more</a>
          </Whisper>
        </li>
      );

      return (
        <ul className="calendar-todo-list">
          {displayList.map((item: any, index: number) => {
            const startDate = moment(item.date)
              // .startOf("D")
              .format("YYYY-MM-DD");
            const endDate = moment(item.date)
              // .endOf("D")
              .format("YYYY-MM-DD");
            return (
              <li
                key={index}
                onClick={() =>
                  navigate(
                    `/dashboard/schedules/list/pending/${
                      startDate + " " + item.time
                    }/${endDate + " " + item.time}`
                  )
                }
              >
                <div className="calendarTask">
                  <Badge />{" "}
                  <span>
                    <b>{item.time}</b> <b>({item.title})</b>
                  </span>
                </div>
              </li>
            );
          })}
          {moreCount ? moreItem : null}
        </ul>
      );
    }

    return null;
  }

  const handleChangeDate = (date: Date) => {
    setFilters((prev: any) => ({
      ...prev,
      startDate: moment(date).startOf("D").format("YYYY-MM-DD HH:mm"),
      endDate: moment(date).endOf("D").format("YYYY-MM-DD HH:mm"),
    }));
  };

  if (loadingDailySchedules) {
    return <Loading isFullScreen />;
  }

  return (
    <div>
      <Calendar
        value={new Date(filters.startDate)}
        bordered
        renderCell={renderCell}
        onChange={handleChangeDate}
      />
    </div>
  );
};

export default SchedulingCalendar;
