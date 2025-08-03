import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Checkbox from '@/components/checkbox';
import DropdownButton from '@/components/button/dropdownButton';
import ListItem from '@/components/List';
import { Tag, TagGroup, Text } from 'rsuite';
import { FilterContext } from '@/context/FilterContext';
import Loading from '@/components/loader';
import SelectDropdown from '@/components/select';
import { getStorage } from '@/utils/storage';
import Empty from '@/components/empty';
import { useFetchInstitutions } from '@/hooks/useInstitutions';

type Institutions = { name: string; _id: string; isForm?: boolean };

const InstitutionFilter = ({
  isForm,
  type,
}: {
  isForm?: boolean;
  type?: string;
}) => {
  const { translation } = useContext(LanguageContext);
  const [selectedCenter, setSelectedCenter] = useState<Institutions[]>([]);
  let { setFilters } = useContext(FilterContext);
  const [value, setValue] = useState({});

  const handleChange = (item: Institutions) => {
    setSelectedCenter((prevSelected) => {
      if (prevSelected.some((institutions) => institutions._id === item._id)) {
        return prevSelected.filter(
          (institutions) => institutions._id !== item._id
        );
      } else {
        return [item];
        // [...prevSelected, item];
      }
    });
  };

  const {
    institutions,
    loadingInstitutions,
    fetchInstitutionsData,
    totalPages,
  } = useFetchInstitutions();

  useEffect(() => {
    fetchInstitutionsData({});
  }, []);

  const renderTitle = (title: string) => {
    return (
      <div className="dropdownTitleContainer">
        <Text className="textBold">
          {title} {selectedCenter.length === 0 && ':'}
        </Text>
        {selectedCenter.length === 0 && (
          <Text className="textBold textPrimary">{translation.all}</Text>
        )}
        <div>
          {renderTag(selectedCenter.slice(0, 3), (i) =>
            handleRemoveSelectedItem(i)
          )}
        </div>
      </div>
    );
  };

  const renderTag = (
    list: Institutions[],
    onRemove: (index: number) => void
  ) => {
    return (
      <TagGroup>
        {list.map((el, i) => (
          <Tag key={i} closable onClose={() => onRemove(i)}>
            {el.name}
          </Tag>
        ))}
      </TagGroup>
    );
  };

  const handleRemoveSelectedItem = (index: number) => {
    setSelectedCenter((prevSelected) =>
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
        options={institutions}
        name="institutions"
        value={value}
        onChange={handleSelectionChange}
        leftIcon="villa"
        placeholder={translation.select}
        label={translation.institutions}
      />
    );
  }

  return (
    <div>
      <DropdownButton
        title={renderTitle(translation.institutions)}
        placement="bottomStart"
        appearance="default"
        minWidth="13vw"
      >
        {false ? (
          <center>
            <Loading />
          </center>
        ) : institutions.length > 0 ? (
          institutions?.map((el: any, i) => (
            <ListItem key={i}>
              <Checkbox
                label={el.name}
                name={el.name}
                checked={selectedCenter.some(
                  (institutions) => institutions._id === el._id
                )}
                onChange={() => handleChange(el)}
              />
            </ListItem>
          ))
        ) : (
          <Empty title={translation.no_data} />
        )}
      </DropdownButton>
    </div>
  );
};

export default InstitutionFilter;
