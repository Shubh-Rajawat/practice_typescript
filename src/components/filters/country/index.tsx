import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "@/components/checkbox";
import DropdownButton from "@/components/button/dropdownButton";
import ListItem from "@/components/List";
import { Tag, TagGroup, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import SelectDropdown from "@/components/select";
import Empty from "@/components/empty";
import Loading from "@/components/loader";
import { useFetchCountries } from "@/hooks/geography/useCountries";

type Country = { value: string; label: string };

const CountryFilter = ({
  isForm,
  type,
}: {
  isForm?: boolean;
  type?: string;
}) => {
  const { fetchCountriesData, loadingCountries, countries } =
    useFetchCountries("dropdown");
  const { translation } = useContext(LanguageContext);
  const [selectedCountry, setSelectedCountry] = useState<Country[]>([]);
  const { setFilters } = useContext(FilterContext);
  const [value, setValue] = useState({});

  const handleChange = async (item: Country) => {
    await setSelectedCountry((prevSelected) => {
      if (prevSelected.some((Country) => Country.value === item.value)) {
        return prevSelected.filter((Country) => Country.value !== item.value);
      } else {
        // [...prevSelected, item]; enable array filters
        return [item];
      }
    });
  };

  useEffect(() => {
    fetchCountriesData();
  }, []);

  useEffect(() => {
    if (type) {
      setFilters((prev: any) => ({
        ...prev,
        [type]: {
          ...prev[type],
          country: selectedCountry,
          page: 0,
          limit: 10,
        },
      }));

      return;
    }

    setFilters((prev: any) => ({
      ...prev,
      country: selectedCountry,
      page: 0,
      limit: 10,
    }));
  }, [selectedCountry]);

  const renderTitle = (title: string) => {
    return (
      <div className="dropdownTitleContainer">
        <Text className="textBold">
          {title} {selectedCountry.length === 0 && ":"}
        </Text>
        {selectedCountry.length === 0 && (
          <Text className="textBold textPrimary">{translation.all}</Text>
        )}
        <div>
          {renderTag(selectedCountry.slice(0, 3), (i) =>
            handleRemoveSelectedItem(i)
          )}
        </div>
      </div>
    );
  };

  const renderTag = (list: Country[], onRemove: (index: number) => void) => {
    return (
      <TagGroup>
        {list.map((el, i) => (
          <Tag key={i} closable onClose={() => onRemove(i)}>
            {el.label}
          </Tag>
        ))}
      </TagGroup>
    );
  };

  const handleRemoveSelectedItem = (index: number) => {
    setSelectedCountry((prevSelected) =>
      prevSelected.filter((_, i) => i !== index)
    );
  };

  const handleSelectionChange = (e: any) => {
    setValue(e);

    handleChange(e);
  };

  if (isForm) {
    return (
      <SelectDropdown
        options={countries}
        name="province"
        value={value}
        onChange={handleSelectionChange}
        leftIcon="flag"
        placeholder={translation.select}
        label={translation.country}
      />
    );
  }

  return (
    <DropdownButton
      title={renderTitle(translation.country)}
      minWidth="10vw"
      placement="bottomStart"
      appearance="default"
    >
      {loadingCountries ? (
        <center>
          <Loading />
        </center>
      ) : countries.length > 0 ? (
        countries.map((el: any, i: number) =>
          el.status == "active" ? (
            <ListItem key={i}>
              <Checkbox
                label={el.label}
                name={el.label}
                // value={el.value} enable this in case need to filter by multiple item
                checked={
                  selectedCountry?.some((fEl) => fEl.value === el.value) ||
                  false
                }
                onChange={() => handleChange(el)}
              />
            </ListItem>
          ) : (
            <></>
          )
        )
      ) : (
        <Empty title={translation.no_data} />
      )}
    </DropdownButton>
  );
};

export default CountryFilter;
