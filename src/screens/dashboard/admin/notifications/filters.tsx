import Filters from "@/components/filters";
import DateFilter from "@/components/filters/date";
import SearchFilter from "@/components/filters/search";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Stack, Text } from "rsuite";
import CenterFilter from "@/components/filters/institution";
import { FilterContext } from "@/context/FilterContext";
import { useNavigate } from "react-router-dom";
import { useFetchNotifications } from "@/hooks/useNotification";

function NotificationFilters() {
  const { translation } = useContext(LanguageContext);
  const [searchValue, setSearchValue] = useState("");
  const { filters } = useContext(FilterContext);

  const navigate = useNavigate();

  const { notificationData, loadingNotifications, fetchNotificationsData } =
    useFetchNotifications();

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
  }, [filters]);

  return (
    <>
      <Filters
        title={translation.notifications}
        sections={[
          <Stack.Item>
            <CenterFilter />
          </Stack.Item>,
          <Stack.Item grow={1} />,
          <Stack.Item>
            <DateFilter />
          </Stack.Item>,
          <Stack.Item grow={1} />,
          <Stack.Item>
            <SearchFilter
              handleSearchChange={(e) => setSearchValue(e)}
              searchValue={searchValue}
              loading={loadingNotifications}
              data={notificationData}
              onSearch={(search) => fetchData(search)}
              placeholder={translation.search + "..."}
              renderMenu={(item: any) => {
                if (item) {
                  return (
                    <Stack spacing={8} style={{ padding: ".5rem 1rem" }}>
                      <Stack.Item>
                        <Text>{item.message}</Text>
                      </Stack.Item>
                    </Stack>
                  );
                }
              }}
              onSelect={(value: string, item: any) => {
                navigate(`/dashboard/notifications/${item._id}`);
              }}
            />
          </Stack.Item>,
        ]}
      />
    </>
  );
}

export default NotificationFilters;
