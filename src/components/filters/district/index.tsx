import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "@/components/checkbox";
import DropdownButton from "@/components/button/dropdownButton";
import ListItem from "@/components/List";
import { Tag, TagGroup, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import SelectDropdown from "@/components/select";
import Empty from "@/components/empty";
import { useFetchDistricts } from "@/hooks/geography/useDistrict";
import Loading from "@/components/loader";
import {
  DistrictGETParameters,
  ProvinceGETParameters,
} from "@/types/geography";

type District = { value: string; label: string };

const DistrictFilter = ({ isForm }: { isForm?: boolean }) => {
  const { fetchDistrictsData, loadingDistricts, districts } =
    useFetchDistricts("dropdown");

  const { translation } = useContext(LanguageContext);
  const [selectedDistrict, setSelectedDistrict] = useState<District[]>([]);
  const { setFilters, filters } = useContext(FilterContext);
  const [value, setValue] = useState({});

  const handleChange = async (item: District) => {
    await setSelectedDistrict((prevSelected) => {
      if (prevSelected.some((district) => district.value === item.value)) {
        return prevSelected.filter((District) => District.value !== item.value);
      } else {
        return [...prevSelected, item];
      }
    });
  };

  useEffect(() => {
    let params: DistrictGETParameters = {};

    if (filters.province) {
      params.provinceId = filters.provinceId;
    }
    fetchDistrictsData(params);
  }, []);

  useEffect(() => {
    setFilters((prev: any) => ({
      ...prev,
      district: selectedDistrict,
    }));
  }, [selectedDistrict]);

  const renderTitle = (title: string) => {
    return (
      <div className="dropdownTitleContainer">
        <Text className="textBold">
          {title} {selectedDistrict.length === 0 && ":"}
        </Text>
        {selectedDistrict.length === 0 && (
          <Text className="textBold textPrimary">{translation.all}</Text>
        )}
        <div>
          {renderTag(selectedDistrict.slice(0, 3), (i) =>
            handleRemoveSelectedItem(i)
          )}
        </div>
      </div>
    );
  };

  const renderTag = (list: District[], onRemove: (index: number) => void) => {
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
    setSelectedDistrict((prevSelected) =>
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
        options={districts}
        name="district"
        value={value}
        onChange={handleSelectionChange}
        leftIcon="villa"
        placeholder={translation.select}
        label={translation.district}
      />
    );
  }

  return (
    <DropdownButton
      title={renderTitle(translation.district)}
      minWidth="10vw"
      placement="bottomStart"
      appearance="default"
    >
      {loadingDistricts ? (
        <center>
          <Loading />
        </center>
      ) : districts.length > 0 ? (
        districts.map((el: any, i: number) => (
          <ListItem key={i}>
            <Checkbox
              label={el.label}
              name={el.label}
              value={el.value}
              onChange={() => handleChange(el)}
            />
          </ListItem>
        ))
      ) : (
        <Empty title={translation.no_data} />
      )}
    </DropdownButton>
  );
};

export default DistrictFilter;
