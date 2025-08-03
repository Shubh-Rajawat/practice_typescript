import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "@/components/checkbox";
import DropdownButton from "@/components/button/dropdownButton";
import ListItem from "@/components/List";
import { Tag, TagGroup, Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import SelectDropdown from "@/components/select";
import Empty from "@/components/empty";
import { useFetchSectors } from "@/hooks/geography/useSector";
import Loading from "@/components/loader";
import { SectorGETParameters } from "@/types/geography";

type Sector = { value: string; label: string };

const SectorFilter = ({ isForm }: { isForm?: boolean }) => {
  const { fetchSectorsData, loadingSectors, sectors } =
    useFetchSectors("dropdown");

  const { translation } = useContext(LanguageContext);
  const [selectedSector, setSelectedSector] = useState<Sector[]>([]);
  const { setFilters, filters } = useContext(FilterContext);
  const [value, setValue] = useState({});

  const handleChange = async (item: Sector) => {
    await setSelectedSector((prevSelected) => {
      if (prevSelected.some((sector) => sector.value === item.value)) {
        return prevSelected.filter((Sector) => Sector.value !== item.value);
      } else {
        return [...prevSelected, item];
      }
    });
  };

  useEffect(() => {
    let params: SectorGETParameters = {};

    if (filters.district) {
      params.districtId = filters.districtId;
    }
    fetchSectorsData(params);
  }, []);

  useEffect(() => {
    setFilters((prev: any) => ({
      ...prev,
      sector: selectedSector,
    }));
  }, [selectedSector]);

  const renderTitle = (title: string) => {
    return (
      <div className="dropdownTitleContainer">
        <Text className="textBold">
          {title} {selectedSector.length === 0 && ":"}
        </Text>
        {selectedSector.length === 0 && (
          <Text className="textBold textPrimary">{translation.all}</Text>
        )}
        <div>
          {renderTag(selectedSector.slice(0, 3), (i) =>
            handleRemoveSelectedItem(i)
          )}
        </div>
      </div>
    );
  };

  const renderTag = (list: Sector[], onRemove: (index: number) => void) => {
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
    setSelectedSector((prevSelected) =>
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
        options={sectors}
        name="sector"
        value={value}
        onChange={handleSelectionChange}
        leftIcon="villa"
        placeholder={translation.select}
        label={translation.sector}
      />
    );
  }

  return (
    <DropdownButton
      title={renderTitle(translation.sector)}
      minWidth="10vw"
      placement="bottomStart"
      appearance="default"
    >
      {loadingSectors ? (
        <center>
          <Loading />
        </center>
      ) : sectors.length > 0 ? (
        sectors.map((el: any, i: number) => (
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

export default SectorFilter;
