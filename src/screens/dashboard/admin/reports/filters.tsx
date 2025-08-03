import Filters from "@/components/filters";
import ProvinceFilter from "@/components/filters/province";
import CenterFilter from "@/components/filters/institution";
import DateFilter from "@/components/filters/date";
import SearchFilter from "@/components/filters/search";
import Button from "@/components/button";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Stack, Text } from "rsuite";
import { useNavigate } from "react-router-dom";
import { useFetchReports } from "@/hooks/useReport";

function ReportFilters() {
  const { translation } = useContext(LanguageContext);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
  const { loadingReport, reports, fetchReportsData } = useFetchReports();

  const fetchData = (search?: string) => {
    fetchReportsData({
      offset: 0,
      limit: 10,
      search: search && search !== "" ? search : undefined,
    });
  };

  useEffect(() => {
    fetchData();
  }, [searchValue]);

  return (
    <Filters
      title={translation.reports}
      sections={[
        // <Stack.Item>
        //   <ProvinceFilter />
        // </Stack.Item>,
        <Stack.Item>
          <CenterFilter type="reports" />
        </Stack.Item>,
        <Stack.Item grow={1} />,
        <Stack.Item>
          <DateFilter type="reports" />
        </Stack.Item>,
        <Stack.Item grow={1} />,
        <Stack.Item>
          <SearchFilter
            handleSearchChange={(e) => setSearchValue(e)}
            searchValue={searchValue}
            loading={loadingReport}
            data={reports}
            onSearch={(search) => fetchData(search)}
            placeholder={translation.search + "..."}
            renderMenu={(item: any) => {
              if (item) {
                return (
                  <Stack spacing={8} style={{ padding: ".5rem 1rem" }}>
                    <Stack.Item>
                      <Text>{item.center}</Text>
                    </Stack.Item>
                  </Stack>
                );
              }
            }}
            onSelect={(value: string, item: any) => {
              navigate(`/dashboard/reports/${item?._id}`);
            }}
          />
        </Stack.Item>,
        <Stack.Item>
          <Button
            text={translation.export}
            onClick={() => console.log("Export")}
          />
        </Stack.Item>,
      ]}
    />
  );
}

export default ReportFilters;
