/* eslint-disable @typescript-eslint/no-explicit-any */
import Filters from '@/components/filters';
import SearchFilter from '@/components/filters/search';
import Button from '@/components/button';
import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { Avatar, Stack } from 'rsuite';
// import { FilterContext } from "@/context/FilterContext";
import useExportData from '@/hooks/useExport';
import { useNavigate } from 'react-router-dom';
import Modal from '@/components/Modal';
import InstitutionForm from './components/AddModal';

interface FilterProps {
  data: any[];
  loading: boolean;
  fetchData: () => void;
}

function DFilters({ fetchData }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [selectedData, setSelectedData] = useState<any>();
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();
  const [addModal, setAddModal] = useState<boolean>(false);

  const handleAddModal = () => {
    setAddModal(true);
  };

  const handleCloseModal = () => {
    setAddModal(false);
  };

  const { exporting, exportData } = useExportData();

  useEffect(() => {}, []);

  const formateAccountsData = () => {
    return [];
  };

  return (
    <>
      <Filters
        sections={[
          <Stack.Item grow={1} />,
          <Stack.Item>
            <SearchFilter
              handleSearchChange={(e) => setSearchValue(e)}
              searchValue={searchValue}
              loading={false}
              data={[]}
              onSearch={() => console.log('search...')}
              placeholder={translation.search}
              renderMenu={(item: any) => {
                const nameChar = item?.name?.charAt(0);
                if (item) {
                  return (
                    <Stack spacing={8} style={{ padding: '.5rem 1rem' }}>
                      <Stack.Item>
                        <Avatar src={item.photo} size="sm" circle>
                          {nameChar}
                        </Avatar>
                      </Stack.Item>
                    </Stack>
                  );
                }
              }}
              onSelect={(value: string, item: any) => {
                setSelectedData(item);
                setSearchValue(value);
              }}
            />
          </Stack.Item>,
          <Stack.Item />,
          <Stack.Item>
            <Button
              text={translation.export}
              onClick={() =>
                exportData({
                  data: formateAccountsData(),
                  format: 'csv',
                  filename: 'Certificates',
                })
              }
              appearance="ghost"
              startIcon="file_save"
              loading={exporting}
              size="sm"
            />
          </Stack.Item>,
          <Stack.Item>
            <Button startIcon="add" onClick={handleAddModal} size="sm" />
          </Stack.Item>,
        ].filter(Boolean)}
      />

      <Modal
        show={addModal}
        title={translation.view_profile || 'Institution Details'}
        handleClose={handleCloseModal}
      >
        <InstitutionForm handleClose={handleCloseModal} fetchData={fetchData} />
      </Modal>
    </>
  );
}

export default DFilters;
