import DropdownButton from "@/components/button/dropdownButton";
import Icon from "@/components/icon";
import { useContext, useEffect, useState } from "react";
import "react-calendar/dist/Calendar.css";
import moment from "moment";
import { Stack, Modal } from "rsuite";
import Button from "@/components/button";
import { FilterContext } from "@/context/FilterContext";
import Input from "@/components/input";
import { LanguageContext } from "@/context/LanguageContext";
import useScreenSize from "@/hooks/useScreenSize";

function DateFilter({
  startDate,
  endDate,
  hideStartDate,
  isAlert,
  type,
  dateFormat = "YYYY-MM-DD",
  displayFormat = "ll",
  inputDateType = "date",
}: {
  startDate?: string;
  endDate?: string;
  hideStartDate?: boolean;
  isAlert?: boolean;
  type?: string;
  dateFormat?: string;
  displayFormat?: string;
  inputDateType?: string;
}) {
  const { translation } = useContext(LanguageContext);
  const [value, setValue] = useState({
    startDate: startDate || moment().subtract(30, "d").format(dateFormat),
    endDate: endDate || moment().format(dateFormat),
  });
  const { setFilters } = useContext(FilterContext);
  const { isPhone, isTablet } = useScreenSize();

  useEffect(() => {
    setFilters((prev: any) => ({
      ...prev,
      ...value,
    }));
  }, []);

  const handleReset = () => {
    if (type) {
      setFilters((prev: any) => ({
        ...prev,
        [type]: {
          ...prev[type],
          startDate: moment().subtract(30, "d").format(dateFormat),
          endDate: moment().format(dateFormat),
          offset: 0,
          limit: 10,
        },
      }));

      setValue((prev: any) => ({
        ...prev,
        [type]: {
          ...prev[type],
          startDate: moment().subtract(30, "d").format(dateFormat),
          endDate: moment().format(dateFormat),
          offset: 0,
          limit: 10,
        },
      }));

      if (isAlert) {
        setFilters((prev: any) => ({
          ...prev,
          [type]: {
            ...prev[type],
            endDate: moment().subtract(30, "d").format(dateFormat),
            offset: 0,
            limit: 10,
          },
        }));
      }

      return;
    }
    setValue((prev) => ({
      ...prev,
      startDate: moment().subtract(30, "d").format(dateFormat),
      endDate: moment().format(dateFormat),
    }));

    if (isAlert) {
      setFilters((prev: any) => ({
        ...prev,
        endDate: moment().subtract(30, "d").format(dateFormat),
        offset: 0,
        limit: 10,
      }));
    }

    setFilters((prev: any) => ({
      ...prev,
      startDate: moment().subtract(30, "d").format(dateFormat),
      endDate: moment().format(dateFormat),
      offset: 0,
      limit: 10,
    }));
  };

  const handleApply = () => {
    if (type) {
      setFilters((prev: any) => ({
        ...prev,
        [type]: {
          ...prev[type],
          ...value,
          offset: 0,
          limit: 10,
        },
      }));
      return;
    }
    setFilters((prev: any) => ({
      ...prev,
      ...value,
      offset: 0,
      limit: 10,
    }));
  };

  return (
    <Stack spacing={8}>
      <Stack.Item>
        <Button
          appearance="default"
          text={
            moment(value.startDate).format(displayFormat) +
            " | " +
            moment(value.endDate).format(displayFormat)
          }
          onClick={() => console.log("select date")}
        />
      </Stack.Item>
      <Stack.Item>
        <DropdownButton
          noCaret
          title={<Icon name="calendar_month" />}
          minWidth={isPhone || isTablet ? "70vw" : "20vw"}
        >
          <div className="card">
            <div className="card-body">
              {!hideStartDate && (
                <Input
                  name="startDate"
                  label={translation.start_date}
                  type={inputDateType}
                  value={value.startDate}
                  onChange={(e) =>
                    setValue((prev) => ({
                      ...prev,
                      startDate: e,
                    }))
                  }
                />
              )}

              <Input
                name="endDate"
                label={translation.end_date}
                type={inputDateType}
                // "datetime-local"
                value={value.endDate}
                onChange={(e) =>
                  setValue((prev) => ({
                    ...prev,
                    endDate: e,
                  }))
                }
              />
              <Modal.Footer>
                <Button
                  text="Reset"
                  appearance="default"
                  onClick={handleReset}
                />
                <Button text="Apply" onClick={handleApply} />
              </Modal.Footer>
            </div>
          </div>
        </DropdownButton>
      </Stack.Item>
    </Stack>
  );
}

export default DateFilter;
