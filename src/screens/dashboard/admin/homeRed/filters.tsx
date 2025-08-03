import Filters from "@/components/filters";
import SearchFilter from "@/components/filters/search";
import Button from "@/components/button";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Stack, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import { useNavigate } from "react-router-dom";
import useExportData from "@/hooks/useExport";
import DateFilter from "@/components/filters/date";

function AFilters({ data }: { fetchData: () => void; data: any[] }) {
  const { translation } = useContext(LanguageContext);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  const { exporting, exportData } = useExportData();

  const fetchSearchData = async (search?: string) => {};

  useEffect(() => {
    fetchSearchData();
  }, []);

  const formateData = () => {
    return data.map((el: any) => {
      return {};
    });
  };

  return (
    <>
      <Filters
        title={translation.my_appointments}
        sections={[
          <Stack.Item>
            <DateFilter />
          </Stack.Item>,
          <Stack.Item grow={1} />,
          <Stack.Item>
            <SearchFilter
              handleSearchChange={(e) => setSearchValue(e)}
              searchValue={searchValue}
              loading={false}
              data={[]}
              onSearch={(search) => fetchSearchData(search)}
              placeholder={translation.search + "..."}
              renderMenu={(item: any) => {
                if (item) {
                  return (
                    <Stack spacing={8} style={{ padding: ".5rem 1rem" }}>
                      <Stack.Item>
                        <Text>{item.name}</Text>
                      </Stack.Item>
                    </Stack>
                  );
                }
              }}
              onSelect={(value: string, item: any) => {
                navigate(`/dashboard/start-review/${item?._id}`);
              }}
            />
          </Stack.Item>,
          <Stack.Item>
            <Button
              text={translation.export}
              onClick={() =>
                exportData({
                  data: formateData(),
                  format: "csv",
                  filename: "Appointments",
                })
              }
              appearance="ghost"
              startIcon="file_save"
              loading={exporting}
            />
          </Stack.Item>,
        ]}
      />
    </>
  );
}

export default AFilters;
