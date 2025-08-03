import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { ActionCell } from "@/components/table/actions";
import { ImageCell } from "@/components/table/image";
import { ActionType } from "@/types/Table";
import { onSort } from "@/utils/common/sort";
import Modal from "@/components/Modal";
import DeleteData from "@/components/Modal/DeleteModal";
import { FilterContext } from "@/context/FilterContext";
import { get } from "lodash";
import { defineAccess } from "@/utils/common/permissions";
import { StatusCell } from "@/components/table/status";
import { DateCell } from "@/components/table/date";
import { useFetchRequests, useFetchSingleRequest } from "@/hooks/useRequest";
import DocumentViewer from "@/components/document-viewer";
import toastMessage from "@/utils/common/toastMessage";

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
  status: string;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, "-");
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({ data, totalPages, loading, fetchData, status }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof ListProps>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);
  const [selectedData, setSelectedData] = useState<any>();
  const [modal, setModal] = useState(false);

  const [selectedAttachment, setSelectedAttachment] = useState(null);
  const [showAttachmentViewer, setShowAttachmentViewer] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [notes, setNotes] = useState("");
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const getButtonIcon = (action: string): string => {
    const iconMap: Record<string, string> = {
      DOSSIER_CREATED: "add",
      DOSSIER_ASSIGNED: "person_check",
      DOSSIER_UNDER_REVIEW: "search",
      ADDITIONAL_INFO_REQUESTED: "help",
      DOSSIER_UPDATED: "edit",
      APPOINTMENT_CONFIRMED: "event_available",
      SESSION_IN_PROGRESS: "schedule",
      IDENTITY_VERIFIED: "verified_user",
      DOCUMENTS_SIGNED: "signature",
      NOTARIZATION_COMPLETED: "gavel",
      DOSSIER_REJECTED: "close",
      DOSSIER_ABANDONED: "delete",
      DOSSIER_REASSIGNED: "swap_horiz",
      APPOINTMENT_RESCHEDULED: "event",
      APPOINTMENT_CANCELLED: "event_busy",
      SESSION_FAILED: "warning",
      IDENTITY_VERIFICATION_FAILED: "person_off",
    };
    return iconMap[action] || "settings";
  };

  const getButtonClass = (action: string): string => {
    const buttonClassMap: Record<string, string> = {
      DOSSIER_CREATED: "btn-outline-info",
      DOSSIER_ASSIGNED: "btn-outline-primary",
      DOSSIER_UNDER_REVIEW: "btn-outline-warning",
      ADDITIONAL_INFO_REQUESTED: "btn-outline-warning",
      DOSSIER_UPDATED: "btn-outline-info",
      APPOINTMENT_CONFIRMED: "btn-outline-success",
      SESSION_IN_PROGRESS: "btn-outline-warning",
      IDENTITY_VERIFIED: "btn-outline-success",
      DOCUMENTS_SIGNED: "btn-outline-success",
      NOTARIZATION_COMPLETED: "btn-outline-success",
      DOSSIER_REJECTED: "btn-outline-danger",
      DOSSIER_ABANDONED: "btn-outline-danger",
      DOSSIER_REASSIGNED: "btn-outline-secondary",
      APPOINTMENT_RESCHEDULED: "btn-outline-warning",
      APPOINTMENT_CANCELLED: "btn-outline-danger",
      SESSION_FAILED: "btn-outline-danger",
      IDENTITY_VERIFICATION_FAILED: "btn-outline-danger",
    };
    return buttonClassMap[action] || "btn-outline-secondary";
  };

  const { requestInfo, loadingSingleRequest, fetchRequestData } =
    useFetchSingleRequest();

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      pendingRequests: {
        ...prev.pendingRequests,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleViewAttachment = (attachment: any) => {
    setSelectedAttachment(attachment);
    setShowAttachmentViewer(true);
  };

  const handleCloseAttachmentViewer = () => {
    setShowAttachmentViewer(false);
    setSelectedAttachment(null);
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      pendingRequests: {
        ...prev.pendingRequests,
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
    setModal(!modal);
    fetchRequestData(item.dossier_id);
    if (item) {
      setSelectedData(item);
    }
  };

  const handleActionExecute = async (action: string, dossierId: string) => {
    setIsProcessing(true)
    setSelectedAction(action)

    try {
      // will change that (was rushing due to the presentation)

      const response = await fetch(`https://minijust.nss.api.dev.huzalabs.com/api/v1/dossiers/${dossierId}/transition`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          next_state: action,
          notes: notes.trim() || "",
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      toastMessage("success","Successfully done!");
      fetchData();
      setNotes("")
      setSelectedAction(null)
      setModal(false)
    } catch (error) {
      console.error("Error executing action:", error)
      toastMessage("error", "Unkown error occured");
    } finally {
      setIsProcessing(false)
      setSelectedAction(null)
    }
  }

  const actions: ActionType[] = [];

  actions.push({
    name: "View",
    icon: "visibility",
    onClick: (rowData: any) => handleModal("", true, rowData),
  });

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
          <HeaderCell className="textBold">IREMBO RefNo</HeaderCell>
          <CompactCell dataKey="irembo_reference" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Beneficiary</HeaderCell>
          <CompactCell dataKey="beneficiary_name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Notary</HeaderCell>
          <CompactCell dataKey="notary_name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Service</HeaderCell>
          <CompactCell dataKey="service_name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Date</HeaderCell>
          <CompactCell dataKey="created_at" />
        </Column>

        <Column width={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>

      <Modal
        show={modal}
        title="Dossier details"
        handleClose={() => setModal(!modal)}
      >
        <div className="modal-content">
          {/* Modal Header */}

          {/* Modal Body */}
          <div className="modal-body">
            {loadingSingleRequest ? (
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: 200 }}
              >
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">
                    loadingSingleRequest...
                  </span>
                </div>
              </div>
            ) : !requestInfo ? (
              <div
                className="text-center text-muted"
                style={{ minHeight: 200 }}
              >
                No details available.
              </div>
            ) : (
              <div className="container-fluid">
                {/* Reference Number */}
                <div className="row mb-3">
                  <div className="col-12">
                    <div className="alert alert-info d-flex align-items-center">
                      <i className="fas fa-hashtag me-2"></i>
                      <div>
                        <strong>Irembo Reference:</strong>
                        <span className="ms-2 font-monospace">
                          {requestInfo.data?.irembo_reference}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Details */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <div className="card h-100">
                      <div className="card-header bg-light">
                        <h6 className="card-title mb-0">
                          <i className="fas fa-user me-2"></i>
                          Personal Information
                        </h6>
                      </div>
                      <div className="card-body">
                        <div className="mb-2">
                          <strong>Beneficiary:</strong>
                          <div className="text-muted">
                            {requestInfo.data?.beneficiary?.name}
                          </div>
                        </div>
                        <div className="mb-2">
                          <strong>National ID:</strong>
                          <div className="text-muted font-monospace">
                            {requestInfo.data?.beneficiary?.national_id}
                          </div>
                        </div>
                        <div>
                          <strong>Notary:</strong>
                          <div className="text-muted">
                            {requestInfo.data?.notary_name}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 mb-3">
                    <div className="card h-100">
                      <div className="card-header bg-light">
                        <h6 className="card-title mb-0">
                          <i className="fas fa-cog me-2"></i>
                          Service Information
                        </h6>
                      </div>
                      <div className="card-body">
                        <div className="mb-2">
                          <strong>Service:</strong>
                          <div className="text-muted">
                            {requestInfo.data?.service_name}
                          </div>
                        </div>
                        <div>
                          <strong>Date:</strong>
                          <div className="text-muted">
                            {new Date(
                              requestInfo.data?.created_at
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Attachments */}
                <div className="row">
                  <div className="col-12">
                    <div className="card">
                      <div className="card-header bg-light">
                        <h6 className="card-title mb-0">
                          <i className="fas fa-paperclip me-2"></i>
                          Attachments ({requestInfo.data?.documents?.length})
                        </h6>
                      </div>
                      <div className="card-body">
                        <div className="list-group list-group-flush">
                          {requestInfo.data?.documents.map(
                            (attachment: any, index: number) => (
                              <div
                                key={index}
                                className="list-group-item d-flex justify-content-between align-items-center px-0"
                              >
                                <div className="d-flex align-items-center">
                                  <i className="fas fa-file-pdf text-danger me-2"></i>
                                  <span>{attachment.originalName}</span>
                                </div>
                                <button
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() =>
                                    handleViewAttachment(attachment)
                                  }
                                >
                                  <i className="fas fa-download me-1"></i>
                                  View
                                </button>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          {!loadingSingleRequest && requestInfo && status == 'DOSSIER_CREATED' && (
            <div className="modal-footer bg-light">
              <div className="w-100">
                {/* Notes Section */}
                <div className="mb-3">
                  <label htmlFor="actionNotes" className="form-label">
                    <i className="fas fa-sticky-note me-1"></i>
                    Notes (Optional)
                  </label>
                  <textarea
                    id="actionNotes"
                    className="form-control"
                    rows={3}
                    placeholder="Add notes for this action..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    disabled={isProcessing}
                  ></textarea>
                  <div className="form-text">{notes.length}/500 characters</div>
                </div>

                {/* Dynamic Action Buttons */}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-success flex-fill"
                    onClick={() => handleActionExecute("DOSSIER_APPROVED",requestInfo.data?.dossier_id)}
                  >
                    {isProcessing && selectedAction === "approve" ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <span
                          className="material-symbols-outlined me-2"
                          style={{ fontSize: "18px" }}
                        >
                          check_circle
                        </span>
                        Approve
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger flex-fill"
                    onClick={() => handleActionExecute("DOSSIER_REJECTED",requestInfo.data?.dossier_id)}
                  >
                    {isProcessing && selectedAction === "reject" ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <span
                          className="material-symbols-outlined me-2"
                          style={{ fontSize: "18px" }}
                        >
                          cancel
                        </span>
                        Reject
                      </>
                    )}
                  </button>
                </div>
                
              </div>
            </div>
          )}
        </div>
      </Modal>

      <DocumentViewer
        show={showAttachmentViewer}
        handleClose={handleCloseAttachmentViewer}
        attachment={selectedAttachment}
      />
    </>
  );
}

export default List;
