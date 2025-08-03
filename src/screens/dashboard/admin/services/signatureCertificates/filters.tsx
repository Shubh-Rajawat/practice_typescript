import React, { useContext, useState } from 'react';
import { Input, Button, Stack } from 'rsuite';
import { LanguageContext } from '@/context/LanguageContext';

interface FilterProps {
  onSearch: (searchTerm: string) => void;
  onFilterChange: (filters: any) => void;
  onRefresh: () => void;
  onAdd: () => void;
}

function Filters({ onSearch, onFilterChange, onRefresh, onAdd }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (value: string) => {
    setSearchValue(value);
    onSearch(value);
  };

  return (
    <div className="filters-container">
      <Stack spacing={16} alignItems="center" style={{flexWrap: 'wrap'}} >
        <Input
          placeholder={translation.search || "Search"}
          value={searchValue}
          onChange={handleSearch}
          style={{ width: 200 }}
        />
        <Button onClick={onRefresh}>
          {translation.refresh || "Refresh"}
        </Button>
        <Button onClick={onAdd} appearance="primary">
          {translation.add_signature || "Add Signature"}
        </Button>
      </Stack>
    </div>
  );
}

export default Filters;
