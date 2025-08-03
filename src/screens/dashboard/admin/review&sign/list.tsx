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
import ButtonCell from "@/components/table/button/buttonCell";
import DocumentViewer from "@/components/document-viewer";
import { useNavigate, useParams } from "react-router-dom";
import OpenDocument from "./openDocument";

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, "-");
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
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
  const [modal, setModal] = useState({
    deleteModal: false,
    pdfModal: false,
  });
  const navigate = useNavigate();
  const { requestId } = useParams();

  const [selectedAttachment, setSelectedAttachment] = useState(null);
  const [showAttachmentViewer, setShowAttachmentViewer] = useState(false);

  const handleCloseAttachmentViewer = () => {
    setShowAttachmentViewer(false);
    setSelectedAttachment(null);
  };

  const handleViewAttachment = (attachment: any) => {
    setSelectedAttachment(attachment);
    setShowAttachmentViewer(true);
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

  const handleOpenDocument = (document: any) => {
    setSelectedData(document);
    setModal((prev) => ({
      ...prev,
      pdfModal: true,
    }));
  };

  return (
    <div className="list-group list-group-flush">
      <h4 className="m-2">Attachments ({data?.length || 0})</h4>
      {data?.map((attachment: any, index: number) => {
        const mimeType = attachment.mimeType || "";
        let iconName = "insert_drive_file"; // default icon
        let iconColorClass = "text-secondary";

        if (mimeType.includes("pdf")) {
          iconName = "picture_as_pdf";
          iconColorClass = "text-danger"; // red
        } else if (
          mimeType.includes("word") ||
          mimeType ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          iconName = "description";
          iconColorClass = "text-primary"; // blue
        } else if (mimeType.startsWith("image/")) {
          iconName = "image";
          iconColorClass = "text-dark"; // black
        }

        return (
          <div
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center shadow-sm rounded p-2 "
          >
            <div className="d-flex align-items-center">
              <span
                className={`material-symbols-outlined me-2 ${iconColorClass}`}
              >
                {iconName}
              </span>
              <span>{attachment.originalName}</span>
            </div>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleViewAttachment(attachment)}
            >
              View
            </button>
          </div>
        );
      })}

      <DocumentViewer
        show={showAttachmentViewer}
        handleClose={handleCloseAttachmentViewer}
        attachment={selectedAttachment}
      />
    </div>
  );
}

export default List;
