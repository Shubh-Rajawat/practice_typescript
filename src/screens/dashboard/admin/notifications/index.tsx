import List from "./list";
import NotificationFilters from "./filters";
import { useFetchNotifications } from "@/hooks/useNotification";
import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";

function Notifications() {
  const { filters } = useContext(FilterContext);
  const {
    notificationData,
    loadingNotifications,
    fetchNotificationsData,
    totalPages,
  } = useFetchNotifications();

  const fetchData = (search?: string) => {
    fetchNotificationsData({
      offset: filters?.notification?.offset || 0,
      limit: filters?.notification?.offset || 10,
      startDate: filters.startDate,
      endDate: filters.endDate,
      search: search && search !== "" ? search : undefined,
    });
  };

  useEffect(() => {
    fetchData();
  }, [filters.notifications]);
  return (
    <div>
      <NotificationFilters />
      <List
        data={notificationData}
        loading={loadingNotifications}
        totalPages={totalPages}
      />
    </div>
  );
}

export default Notifications;
