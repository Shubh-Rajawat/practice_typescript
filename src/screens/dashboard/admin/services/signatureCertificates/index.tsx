import React, { useEffect, useState, useCallback } from 'react';
import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { FilterContext } from '@/context/FilterContext';
import { useFetchSignatures, useSignatureActions } from '@/hooks/useCertificates';
import { getStorage } from '@/utils/storage';
import { UserType } from '@/types/User';
import toastMessage from '@/utils/common/toastMessage';
import Filters from './filters';
import List from './list';
import AddSignature from './add';
import Modal from '@/components/Modal';

function SignatureCertificates() {
  const { translation } = useContext(LanguageContext);
  const { setFilters } = useContext(FilterContext);
  const [user, setUser] = useState<UserType | null>(null);
  const [modal, setModal] = useState({
    addModal: false,
  });
  const [selectedData, setSelectedData] = useState<any>(null);

  // Get filters from context
  const [filters, setLocalFilters] = useState({
    page: 1,
    limit: 10,
    search: '',
    type: '',
    userId: '',
  });

  // Fetch signatures with proper params
  const {
    signatures,
    totalPages,
    loading,
    error,
    refetch: fetchSignatures,
  } = useFetchSignatures({
    page: filters.page,
    limit: filters.limit,
    search: filters.search,
    type: filters.type as 'personal' | 'officialRole' | undefined,
    userId: filters.userId,
  });

  // Signature actions
  const {
    deleteSignature,
    isDeleting,
    deleteError,
  } = useSignatureActions();

  // Get logged-in user
  useEffect(() => {
    const getLoggedInUser = async () => {
      try {
        const userData = await getStorage();
        setUser(userData);
        if (userData?.userId) { // Changed from _id to userId
          setLocalFilters(prev => ({ ...prev, userId: userData.userId })); // Changed from _id to userId
        }
      } catch (error) {
        console.error('Failed to get logged-in user:', error);
      }
    };
    getLoggedInUser();
  }, []);

  // Update filters in context
  useEffect(() => {
    setFilters((prev: any) => ({
      ...prev,
      signatures: filters,
    }));
  }, [filters, setFilters]);

  // Fetch data when filters change
  useEffect(() => {
    if (user?.userId) { // Changed from _id to userId
      fetchSignatures();
    }
  }, [filters, user?.userId, fetchSignatures]); // Changed from _id to userId

  // Handle filter changes
  const handleFilterChange = useCallback((newFilters: any) => {
    setLocalFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  // Handle search
  const handleSearch = useCallback((searchTerm: string) => {
    setLocalFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
  }, []);

  // Handle pagination
  const handlePageChange = useCallback((page: number) => {
    setLocalFilters(prev => ({ ...prev, page }));
  }, []);

  const handleLimitChange = useCallback((limit: number) => {
    setLocalFilters(prev => ({ ...prev, limit, page: 1 }));
  }, []);

  // Handle modal
  const handleModal = useCallback((modalName: string, action: boolean, item?: any) => {
    setModal(prev => ({
      ...prev,
      [modalName]: action,
    }));
    
    if (item) {
      setSelectedData(item);
    }
  }, []);

  // Handle delete
  const handleDelete = useCallback(async (signatureId: string) => {
    try {
      await deleteSignature({ signatureId });
      toastMessage('success', 'Signature deleted successfully');
      fetchSignatures();
    } catch (error: any) {
      toastMessage('error', error.message || 'Failed to delete signature');
    }
  }, [deleteSignature, fetchSignatures]);

  // Handle refresh
  const handleRefresh = useCallback(() => {
    fetchSignatures();
  }, [fetchSignatures]);

  // Handle error
  useEffect(() => {
    if (error) {
      toastMessage('error', 'Failed to fetch signatures');
    }
  }, [error]);

  return (
    <div className="row">
      <div className="col-12">
        <Filters
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          onRefresh={handleRefresh}
          onAdd={() => handleModal('addModal', true)}
        />

        <List
          data={signatures}
          loading={loading || isDeleting}
          onDelete={handleDelete}
          onEdit={(item) => handleModal('addModal', true, item)}
          pagination={{
            current: filters.page,
            total: totalPages,
            pageSize: filters.limit,
            onChange: handlePageChange,
            onLimitChange: handleLimitChange,
          }}
        />

        {modal.addModal && (
          <Modal
            show={modal.addModal}
            onHide={() => handleModal('addModal', false)}
            size="md"
          >
            <AddSignature
              handleClose={() => handleModal('addModal', false)}
              getData={fetchSignatures}
              selectedData={selectedData}
            />
          </Modal>
        )}
      </div>
    </div>
  );
}

export default SignatureCertificates;
