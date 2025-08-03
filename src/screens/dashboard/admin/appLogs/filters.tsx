import Filters from "@/components/filters";
import DateFilter from "@/components/filters/date";
import { useContext } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Stack } from "rsuite";

function NotificationFilters() {
  const { translation } = useContext(LanguageContext);

  return (
    <>
      <Filters
        title={translation.logs}
        sections={[
          <Stack.Item grow={1} />,
          <Stack.Item>
            <DateFilter type="logs" />
          </Stack.Item>,
          <Stack.Item grow={1} />,
        ]}
      />
    </>
  );
}

export default NotificationFilters;
