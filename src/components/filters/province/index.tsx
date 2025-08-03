import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "@/components/checkbox";
import DropdownButton from "@/components/button/dropdownButton";
import ListItem from "@/components/List";
import { Tag, TagGroup, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import SelectDropdown from "@/components/select";
import Empty from "@/components/empty";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import Loading from "@/components/loader";

type Province = { value: string; label: string };

const ProvinceFilter = ({
  isForm,
  type,
}: {
  isForm?: boolean;
  type?: string;
}) => {
  const { fetchProvincesData, loadingProvinces, provinces } =
    useFetchProvinces("dropdown");
  const { translation } = useContext(LanguageContext);
  const [selectedProvince, setSelectedProvince] = useState<Province[]>([]);
  const { setFilters } = useContext(FilterContext);
  const [value, setValue] = useState({});

  const handleChange = async (item: Province) => {
    await setSelectedProvince((prevSelected) => {
      if (prevSelected.some((Province) => Province.value === item.value)) {
        return prevSelected.filter((Province) => Province.value !== item.value);
      } else {
        // [...prevSelected, item]; enable array filters
        return [item];
      }
    });
  };

  useEffect(() => {
    fetchProvincesData();
  }, []);

  useEffect(() => {
    if (type) {
      setFilters((prev: any) => ({
        ...prev,
        [type]: {
          ...prev[type],
          province: selectedProvince,
        },
      }));
      return;
    }
    setFilters((prev: any) => ({
      ...prev,
      province: selectedProvince,
    }));
  }, [selectedProvince]);

  const renderTitle = (title: string) => {
    return (
      <div className="dropdownTitleContainer">
        <Text className="textBold">
          {title} {selectedProvince.length === 0 && ":"}
        </Text>
        {selectedProvince.length === 0 && (
          <Text className="textBold textPrimary">{translation.all}</Text>
        )}
        <div>
          {renderTag(selectedProvince.slice(0, 3), (i) =>
            handleRemoveSelectedItem(i)
          )}
        </div>
      </div>
    );
  };

  const renderTag = (list: Province[], onRemove: (index: number) => void) => {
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
    setSelectedProvince((prevSelected) =>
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
        options={provinces}
        name="province"
        value={value}
        onChange={handleSelectionChange}
        leftIcon="villa"
        placeholder={translation.select}
        label={translation.province}
      />
    );
  }

  return (
    <DropdownButton
      title={renderTitle(translation.province)}
      minWidth="10vw"
      placement="bottomStart"
      appearance="default"
    >
      {loadingProvinces ? (
        <center>
          <Loading />
        </center>
      ) : provinces.length > 0 ? (
        provinces.map((el: any, i: number) =>
          el.status == "active" ? (
            <ListItem key={i}>
              <Checkbox
                label={el.label}
                name={el.label}
                // value={el.value} enable this in case need to filter by multiple item
                checked={
                  selectedProvince?.some((fEl) => fEl.value === el.value) ||
                  false
                }
                onChange={() => handleChange(el)}
              />
            </ListItem>
          ) : (
            <div key={i}></div>
          )
        )
      ) : (
        <Empty title={translation.no_data} />
      )}
    </DropdownButton>
  );
};

export default ProvinceFilter;
