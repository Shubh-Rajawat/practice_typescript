import Filters from "@/components/filters";
import SearchFilter from "@/components/filters/search";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { Stack, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import { useFetchModules } from "@/hooks/useModules";

function ModuleFilters({ fetchData }: { fetchData: () => void }) {
  const { translation } = useContext(LanguageContext);
  const [searchValue, setSearchValue] = useState("");
  const { filters } = useContext(FilterContext);
  const { modules, loadingModules, fetchModulesData } = useFetchModules();

  const fetchSearchData = (search?: string) => [
    fetchModulesData({
      offset: filters?.module?.offset || 0,
      limit: filters?.module?.limit || 10,
      search: search || undefined,
    }),
  ];

  useEffect(() => {
    fetchSearchData();
  }, []);
  return (
    <>
      <Filters
        title={translation.modules}
        sections={[
          <Stack.Item grow={1} />,
          <Stack.Item>
            <SearchFilter
              handleSearchChange={(e) => setSearchValue(e)}
              searchValue={searchValue}
              loading={loadingModules}
              data={modules}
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
                console.log(item);
              }}
            />
          </Stack.Item>,
        ]}
      />
    </>
  );
}

export default ModuleFilters;
