import Table from '@/components/table';
import { Button, Table as LibTable } from 'rsuite';
import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { ActionCell } from '@/components/table/actions';
import { ImageCell } from '@/components/table/image';
import { ActionType } from '@/types/Table';
import { onSort } from '@/utils/common/sort';
import Modal from '@/components/Modal';
import DeleteData from '@/components/Modal/DeleteModal';
import ApplicationWorkflowStep from '@/components/workflow/ApplicationWorkflowStep';
import { FilterContext } from '@/context/FilterContext';
import { get, set } from 'lodash';
import { defineAccess } from '@/utils/common/permissions';
import { StatusCell } from '@/components/table/status';
import { DateCell } from '@/components/table/date';
import normalizeStatus from '@/utils/common/normalizeStatus';
import { apiHandler } from '@/api';
import CustomTabs from '@/components/tabs';
import { useMoveApplication } from '@/hooks/useAllApplications';
import { getStorage } from '@/utils/storage';

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, '-');
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

// View Application component for the modal
const ViewApplication = ({
  data,
  onForward,
  onRequestAction,
  onReject,
  onWorkflowManage,
}: {
  data: any;
  onForward?: (data: any) => void;
  onRequestAction?: (data: any) => void;
  onReject?: (data: any) => void;
  onWorkflowManage?: (data: any) => void;
}) => {
  const { translation } = useContext(LanguageContext);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      const user = await getStorage();
      setUserRole(user?.user?.role?.roleType);
    };
    fetchUserRole();
  }, []);

  if (!data)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500 text-lg">
          {translation.no_data_available || 'No data available'}
        </div>
      </div>
    );

  // Helper function to render form field
  const renderField = (label: string, value: any) => {
    return (
      <div className="mb-4">
        <label className="block textBold text-gray-700 text-sm font-bold mb-2">
          {label}
        </label>
        <div className="bg-gray-100 p-2 rounded border border-gray-200">
          {value || '-'}
        </div>
      </div>
    );
  };

  // Counter for documents
  let documentCounter = 1;

  // Helper function to render document link with numbering
  const renderDocumentLink = (url: any, label: string) => {
    if (!url) return null;
    const basehref = apiHandler();

    const href =
      typeof url === 'object' && url.link
        ? url.link
        : typeof url === 'string'
        ? `${basehref}/documents/${url}/preview`
        : '#';

    const currentNumber = documentCounter++;

    return (
      <div className="mb-4 bg-gray-50 border border-gray-200 rounded p-3 hover:border-blue-300 transition-colors">
        <div className="flex justify-between items-center">
          <span className="textBold text-gray-700">
            {currentNumber}. {label}
          </span>
          <br />
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 flex items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3 h-3 mr-1 flex-shrink-0"
              style={{
                minWidth: '15px',
                maxWidth: '15px',
                minHeight: '15px',
                maxHeight: '15px',
              }}
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            <span className="text-xs">{`${translation.view}`}</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="p-4 max-h-[60vh] overflow-y-auto">
        {/* Status Banner */}
        <div
          className={`mb-6 p-1 rounded text-center ${
            data.status === 'approved'
              ? 'bg-success-subtle text-lg textBold mb-4 border-b pb-2'
              : data.status === 'rejected'
              ? 'bg-danger-subtle text-lg textBold mb-4 border-b pb-2'
              : data.status === 'pending_review'
              ? 'bg-warning-subtle text-lg textBold mb-4 border-b pb-2'
              : data.status === 'request_for_action'
              ? 'bg-warning text-lg textBold mb-4 border-b pb-2'
              : ''
          }`}
        >
          {data.createdAt && (
            <span className="block text-sm mt-1">
              {translation.createdAt || 'Submitted on'}:{' '}
              {new Date(data.createdAt).toLocaleDateString()}
            </span>
          )}
          <br />
          <span className="font-semibold">
            {translation.status || 'Status'}: {normalizeStatus(data.status)}
          </span>
        </div>

        {/* Request for Action notification */}
        {data.status === 'request_for_action' ||
          (data.status === 'rejected' && data.comment && (
            <div className="mb-6 bg-blue-50 border border-blue-200 p-4 rounded">
              <label className="block textBold text-gray-700 text-sm font-bold mb-2">
                {'Comment'}
              </label>
              <p className="text-blue-700">{data.comment}</p>
            </div>
          ))}

        <CustomTabs
          options={[
            {
              title: translation.personal_information || 'Personal Information',
              data: (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Personal Information Section */}
                  <div>
                    {renderField(
                      translation.first_name || 'First Name',
                      data.firstName
                    )}
                    {renderField(
                      translation.last_name || 'Last Name',
                      data.lastName
                    )}
                    {renderField(translation.email || 'Email', data.email)}
                    {renderField(
                      translation.phone_number || 'Phone Number',
                      data.phoneNumber
                    )}
                  </div>

                  {/* Residence Information */}
                  {data.residence && (
                    <div>
                      <h3 className="text-lg font-bold mb-4 border-b pb-2">
                        {translation.residence || 'Address of Residence'}
                      </h3>
                      {data.residence.province &&
                        renderField(
                          translation.province || 'Province',
                          data.residence.province
                        )}
                      {data.residence.district &&
                        renderField(
                          translation.district || 'District',
                          data.residence.district
                        )}
                      {data.residence.sector &&
                        renderField(
                          translation.sector || 'Sector',
                          data.residence.sector
                        )}
                      {data.residence.cell &&
                        renderField(
                          translation.cell || 'Cell',
                          data.residence.cell
                        )}
                      {data.residence.village &&
                        renderField(
                          translation.village || 'Village',
                          data.residence.village
                        )}
                    </div>
                  )}
                </div>
              ),
            },
            {
              title: translation.documents || 'Supporting Documents',
              data: (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {/* All Documents in Grid */}
                    {data.documents.nationalIdDoc &&
                      renderDocumentLink(
                        data.documents.nationalIdDoc,
                        translation.national_id || 'National ID'
                      )}
                    {data.documents.birthCertificate &&
                      renderDocumentLink(
                        data.documents.birthCertificate,
                        translation.birth_certificate || 'Birth Certificate'
                      )}
                    {data.documents.nationalityCertificate &&
                      renderDocumentLink(
                        data.documents.nationalityCertificate,
                        translation.nationality_certificate ||
                          'Nationality Certificate'
                      )}
                    {data.documents.applicationLetter &&
                      renderDocumentLink(
                        data.documents.applicationLetter,
                        translation.application_letter || 'Application Letter'
                      )}
                    {data.documents.experienceCertificate &&
                      renderDocumentLink(
                        data.documents.experienceCertificate,
                        translation.service_certificate || 'Service Certificate'
                      )}
                    {data.documents.cv &&
                      renderDocumentLink(
                        data.documents.cv,
                        translation.cv || 'CV/Resume'
                      )}
                    {data.documents.goodConductCertificate &&
                      renderDocumentLink(
                        data.documents.goodConductCertificate,
                        translation.good_conduct ||
                          'Certificate of Good Conduct'
                      )}
                    {data.documents.criminalRecord &&
                      renderDocumentLink(
                        data.documents.criminalRecord,
                        translation.criminal_record || 'Criminal Record'
                      )}
                    {data.documents.notarizedLawDegree &&
                      renderDocumentLink(
                        data.documents.notarizedLawDegree,
                        translation.law_degree || 'Law Degree'
                      )}
                  </div>

                  {/* Additional Information */}
                  {data.additionalInfo &&
                    Object.keys(data.additionalInfo).length > 0 && (
                      <>
                        <h3 className="text-lg font-bold mt-6 mb-4 border-b pb-2">
                          {translation.additional_information ||
                            'Additional Information'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {Object.entries(data.additionalInfo).map(
                            ([key, value]) => (
                              <div key={key}>{renderField(key, value)}</div>
                            )
                          )}
                        </div>
                      </>
                    )}
                </>
              ),
            },
          ]}
        />
      </div>

      {/* Modal Footer with Action Buttons */}
      {userRole !== 'private_notary_applicant' && (
        <div className="bg-gray-100 px-4 py-3 border-top border-gray-200">
          {/* Workflow Management Button - Always visible for e-notary admin */}
          <div className="d-flex justify-content-between mb-3">
            <button
              onClick={() => onWorkflowManage && onWorkflowManage(data)}
              className="px-4 py-2 btn"
              style={{
                backgroundColor: '#0D47A1',
                color: 'white',
                borderColor: '#0D47A1',
              }}
            >
              <i
                className="material-icons me-2"
                style={{ fontSize: '16px', verticalAlign: 'middle' }}
              >
                account_tree
              </i>
              {translation.workflow_management || 'Manage Workflow'}
            </button>
          </div>

          {/* Original Action Buttons - Only for pending review */}
          {data.status &&
            data.status.toLowerCase() !== 'approved' &&
            data.status.toLowerCase() !== 'rejected' && (
              <div className="d-flex justify-content-between">
                <button
                  onClick={() => onForward && onForward(data)}
                  className="px-4 py-2 btn btn-primary"
                >
                  {translation.forward || 'Forward'}
                </button>
                <button
                  onClick={() => onRequestAction && onRequestAction(data)}
                  className="px-4 py-2 btn btn-outline-primary"
                >
                  {translation.request_action || 'Request Action'}
                </button>
                <button
                  onClick={() => onReject && onReject(data)}
                  className="px-4 py-2 btn btn-outline-danger"
                >
                  {translation.reject || 'Reject'}
                </button>
              </div>
            )}
        </div>
      )}
    </>
  );
};

function List({ data, totalPages, loading, fetchData }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof ListProps>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);
  const [selectedData, setSelectedData] = useState<any>();
  const {
    moveApplication,
    loading: moveLoading,
    response: moveResponse,
  } = useMoveApplication();
  const [modal, setModal] = useState({
    deleteModal: false,
    viewApplicationModal: false,
    forwardApplicationModal: false,
    requestActionModal: false,
    rejectApplicationModal: false,
    workflowManageModal: false,
  });
  const [comment, setComment] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      const user = await getStorage();
      setUserRole(user?.user?.role?.roleType);
    };
    fetchUserRole();
  }, []);

  const submitAction = async (payload: any) => {
    try {
      const storage = await getStorage();
      const { user } = storage || {};
      await moveApplication({
        applicationId: selectedData.applicationId,
        action: payload?.action,
        comments: payload.comment || '',
        reviewerId: user?.userId,
      });
      fetchData();
      setComment('');
      setReason('');
    } catch (error) {
      console.error('Error submitting action:', error);
    }
  };

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      digitalCertificate: {
        ...prev.digitalCertificate,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      digitalCertificate: {
        ...prev.digitalCertificate,
        offset: dataKey,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof ListProps;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  const handleModal = (modal: string, action: boolean, item?: any) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));

    if (item) {
      setSelectedData(item);
    }
  };

  // Handle forward action
  const handleForward = (data: any) => {
    // Close view modal and open forward modal
    handleModal('viewApplicationModal', false);
    handleModal('forwardApplicationModal', true, data);
  };

  // Handle request action
  const handleRequestAction = (data: any) => {
    // Close view modal and open request action modal
    handleModal('viewApplicationModal', false);
    handleModal('requestActionModal', true, data);
  };

  // Handle reject action
  const handleReject = (data: any) => {
    // Close view modal and open reject modal
    handleModal('viewApplicationModal', false);
    handleModal('rejectApplicationModal', true, data);
  };

  // Handle workflow manage action
  const handleWorkflowManage = (data: any) => {
    // Close view modal and open workflow modal
    handleModal('viewApplicationModal', false);
    handleModal('workflowManageModal', true, data);
  };

  const actions: ActionType[] = [];

  // if (defineAccess({ method: "GET", module: "certificates" })) {
  actions.push({
    name: translation.view_application,
    icon: 'visibility',
    onClick: (rowData: any) =>
      handleModal('viewApplicationModal', true, rowData),
  });
  // }

  return (
    <>
      <Table
        data={onSort({
          data,
          sortColumn,
          sortType,
        })}
        handleSortClick={({ sortColumn, sortType }) =>
          handleSortClick({
            sortColumn: sortColumn as keyof ListProps,
            sortType,
          })
        }
        sortColumn={sortColumn as string}
        sortType={sortType}
        loading={loading}
        page={page}
        limit={limit}
        handleChangeLimit={handleChangeLimit}
        setPage={handleChangePage}
        totalPages={totalPages}
      >
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.first_name}</HeaderCell>
          <CompactCell dataKey="firstName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.last_name}</HeaderCell>
          <CompactCell dataKey="lastName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">
            {translation.phone_number}
          </HeaderCell>
          <CompactCell dataKey="phoneNumber" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.email}</HeaderCell>
          <CompactCell dataKey="email" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.date}</HeaderCell>
          <DateCell dataKey="createdAt" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.status}</HeaderCell>
          <StatusCell dataKey="status" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Current Step</HeaderCell>
          <StatusCell dataKey="currentStepStepName" />
        </Column>

        <Column width={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>

      {/* View Application Modal */}
      <Modal
        show={modal.viewApplicationModal}
        title={`${translation.view || 'View'} ${
          translation.application || 'Application'
        }`}
        handleClose={() => handleModal('viewApplicationModal', false)}
      >
        <ViewApplication
          data={selectedData}
          onForward={handleForward}
          onRequestAction={handleRequestAction}
          onReject={handleReject}
          onWorkflowManage={handleWorkflowManage}
        />
      </Modal>

      {/* Delete Modal */}
      <Modal
        show={modal.deleteModal}
        title={translation.delete_data}
        handleClose={() => handleModal('deleteModal', false)}
      >
        <DeleteData
          secretText={selectedData?.firstName || ''}
          handleCloseModal={() => handleModal('deleteModal', false)}
          url={`/accounts/${selectedData?._id}`}
          refreshListData={fetchData}
          data={{
            _id: selectedData?._id,
          }}
        />
      </Modal>

      {/* Forward Application Modal */}
      <Modal
        show={modal.forwardApplicationModal}
        title={`${translation.approval || 'Forward'} ${
          translation.application || 'Application'
        }`}
        handleClose={() => handleModal('forwardApplicationModal', false)}
      >
        <div className="p-4">
          <div className="bg-success-subtle p-3 rounded text-center mb-4">
            <p className="textBold">
              {translation.forward_application_confirmation ||
                'Are you sure you want to forward this application to the next stage?'}
            </p>
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button
              className="px-4 py-2 btn btn-outline-secondary"
              onClick={() => handleModal('forwardApplicationModal', false)}
            >
              {translation.cancel || 'Cancel'}
            </button>
            <button
              className="px-4 py-2 btn btn-success"
              onClick={() => {
                // Add your approval logic here
                // After approval, close the modal and refresh the data
                submitAction({ action: 'approved' });
                handleModal('forwardApplicationModal', false);
              }}
            >
              {translation.forward || 'Forward'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Request Action Modal */}
      <Modal
        show={modal.requestActionModal}
        title={`${translation.request_action || 'Request Action'} ${
          translation.application || 'Application'
        }`}
        handleClose={() => handleModal('requestActionModal', false)}
      >
        <div className="p-4">
          <div className="bg-warning-subtle p-3 rounded text-center mb-4">
            <p className="textBold">
              {translation.request_action_confirmation ||
                'Request additional information for this application'}
            </p>
          </div>

          <div className="mb-4">
            <label className="block textBold text-gray-700 mb-2">
              {translation.action_comment || 'Comment'}
            </label>
            <textarea
              className="p-2 w-100 border rounded"
              rows={4}
              placeholder={
                translation.enter_action_comment ||
                'Enter details about what actions are needed'
              }
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button
              className="px-4 py-2 btn btn-outline-secondary"
              onClick={() => handleModal('requestActionModal', false)}
            >
              {translation.cancel || 'Cancel'}
            </button>
            <button
              className="px-4 py-2 btn btn-warning"
              onClick={() => {
                // Add your request action logic here
                submitAction({
                  action: 'request_for_action',
                  comment: comment,
                });
                handleModal('requestActionModal', false);
              }}
            >
              {translation.submit || 'Submit'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Reject Application Modal */}
      <Modal
        show={modal.rejectApplicationModal}
        title={`${translation.reject || 'Reject'} ${
          translation.application || 'Application'
        }`}
        handleClose={() => handleModal('rejectApplicationModal', false)}
      >
        <div className="p-4">
          <div className="bg-danger-subtle p-3 rounded text-center mb-4">
            <p className="textBold">
              {translation.reject_application_confirmation ||
                'Application Rejection?'}
            </p>
          </div>

          <div className="mb-4">
            <label className="block textBold text-gray-700 mb-2">
              {translation.rejection_reason || 'Rejection Reason'}
            </label>
            <textarea
              className="p-2 w-100 border rounded"
              rows={4}
              placeholder={
                translation.enter_rejection_reason || 'Enter rejection reason'
              }
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            ></textarea>
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button
              className="px-4 py-2 btn btn-outline-secondary"
              onClick={() => handleModal('rejectApplicationModal', false)}
            >
              {translation.cancel || 'Cancel'}
            </button>
            <button
              className="px-4 py-2 btn btn-danger"
              onClick={() => {
                // Add your rejection logic here
                submitAction({
                  action: 'rejected',
                  comment: reason,
                });
                handleModal('rejectApplicationModal', false);
              }}
            >
              {translation.reject || 'Reject'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Workflow Management Modal */}
      <Modal
        show={modal.workflowManageModal}
        title={`${translation.workflow_management || 'Workflow Management'} - ${
          selectedData?.firstName
        } ${selectedData?.lastName}`}
        handleClose={() => handleModal('workflowManageModal', false)}
        size="lg"
      >
        <ApplicationWorkflowStep
          application={selectedData}
          onStepChange={(applicationId, newStep) => {
            console.log('Workflow step changed:', applicationId, newStep);
            // Refresh data after step change
            fetchData();
            // Close modal
            handleModal('workflowManageModal', false);
          }}
          onClose={() => handleModal('workflowManageModal', false)}
        />
      </Modal>
    </>
  );
}

export default List;
