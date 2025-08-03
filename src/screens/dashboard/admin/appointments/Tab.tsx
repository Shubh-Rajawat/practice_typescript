import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import CustomTabs from "@/components/tabs";
import Centers from ".";
import TimeSlots from "../timeslots";

function CenterTabs() {
  const { translation } = useContext(LanguageContext);
  return (
    <div>
      <CustomTabs
        options={[
          {
            title: translation.centers,
            data: <Centers />,
          },
          {
            title: translation.time_slots,
            data: <TimeSlots />,
          },
        ]}
      />
    </div>
  );
}

export default CenterTabs;
