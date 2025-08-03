import { apiHandler } from "@/api"

interface Attachment {
  originalName: string
  mimeType: string
  documentId: string
  size?: string
}

interface AttachmentViewerModalProps {
  show: boolean
  handleClose: () => void
  attachment: Attachment | null
}

export default function DocumentViewer({ show, handleClose, attachment }: AttachmentViewerModalProps) {
  if (!show || !attachment) return null
  const baseUrl = apiHandler()
  const renderAttachmentContent = () => {
    const {  mimeType, originalName, documentId } = attachment
    

    const docUrl = `${baseUrl}/documents/${documentId}/preview`

    // PDF files
    if (mimeType === "application/pdf") {
      return (
        <div className="w-100" style={{ height: "70vh" }}>
          <iframe src={docUrl} className="w-100 h-100 border-0" title={`PDF Viewer - ${originalName}`}></iframe>
        </div>
      )
    }

    // Image files
    if (mimeType.startsWith("image/")) {
      return (
        <div className="text-center">
          <img
            src={docUrl || "/placeholder.svg"}
            alt={originalName}
            className="img-fluid"
            style={{ maxHeight: "70vh", objectFit: "contain" }}
          />
        </div>
      )
    }

    // Text files
    if (mimeType.startsWith("text/") || mimeType === "application/json") {
      return (
        <div style={{ height: "70vh", overflow: "auto" }}>
          <iframe src={docUrl} className="w-100 h-100 border-0" title={`Text Viewer - ${originalName}`}></iframe>
        </div>
      )
    }

    // Word documents
    if (
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimeType === "application/msword"
    ) {
      return (
        <div className="text-center py-5">
          <i className="fas fa-file-word text-primary" style={{ fontSize: "4rem" }}></i>
          <h5 className="mt-3">Word Document</h5>
          <p className="text-muted">This file type cannot be previewed directly.</p>
          <a href={docUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <i className="fas fa-external-link-alt me-2"></i>
            Open in New Tab
          </a>
        </div>
      )
    }

    // Excel files
    if (
      mimeType === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      mimeType === "application/vnd.ms-excel"
    ) {
      return (
        <div className="text-center py-5">
          <i className="fas fa-file-excel text-success" style={{ fontSize: "4rem" }}></i>
          <h5 className="mt-3">Excel Document</h5>
          <p className="text-muted">This file type cannot be previewed directly.</p>
          <a href={docUrl} target="_blank" rel="noopener noreferrer" className="btn btn-success">
            <i className="fas fa-external-link-alt me-2"></i>
            Open in New Tab
          </a>
        </div>
      )
    }

    // Default fallback for unsupported types
    return (
      <div className="text-center py-5">
        <i className="fas fa-file text-secondary" style={{ fontSize: "4rem" }}></i>
        <h5 className="mt-3">File Preview Not Available</h5>
        <p className="text-muted">This file type ({mimeType}) cannot be previewed.</p>
        <a href={docUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <i className="fas fa-external-link-alt me-2"></i>
          Open in New Tab
        </a>
      </div>
    )
  }

  const getFileIcon = (mimeType: string) => {
    if (mimeType === "application/pdf") return "fas fa-file-pdf text-danger"
    if (mimeType.startsWith("image/")) return "fas fa-file-image text-info"
    if (
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimeType === "application/msword"
    )
      return "fas fa-file-word text-primary"
    if (
      mimeType === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      mimeType === "application/vnd.ms-excel"
    )
      return "fas fa-file-excel text-success"
    if (mimeType.startsWith("text/")) return "fas fa-file-alt text-secondary"
    return "fas fa-file text-secondary"
  }

  return (
    <>
      {/* Modal Backdrop */}
      <div className="modal-backdrop fade show" onClick={handleClose} style={{ zIndex: 1060 }}></div>

      {/* Modal */}
      <div className="modal fade show d-block" tabIndex={-1} style={{ zIndex: 1070 }} onClick={handleClose}>
        <div className="modal-dialog modal-xl modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header bg-dark text-white">
              <h5 className="modal-title d-flex align-items-center">
                <i className={`${getFileIcon(attachment.mimeType)} me-2`}></i>
                {attachment.originalName}
              </h5>
              <div className="d-flex align-items-center gap-3">
                {attachment.size && <small className="text-light opacity-75">Size: {attachment.size} bytes</small>}
                {/* <a
                  href={attachment.docUrl}
                  download={attachment.originalName}
                  className="btn btn-outline-light btn-sm"
                  title="Download file"
                >
                  <span className="material-symbols-outlined">download</span>
                </a> */}
                <button type="button" className="btn-close btn-close-white" onClick={handleClose}></button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="modal-body p-0">{renderAttachmentContent()}</div>

            {/* Modal Footer */}
            <div className="modal-footer bg-light">
              <div className="d-flex justify-content-between align-items-center w-100">
                <div className="text-muted small">
                  <i className="fas fa-info-circle me-1"></i>
                  File Type: {attachment.mimeType}
                </div>
                <div className="d-flex gap-2">
                  <a
                    href={`${baseUrl}/documents/${attachment.documentId}/preview`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary btn-sm"
                  >
                    <i className="fas fa-external-link-alt me-1"></i>
                    Open in New Tab
                  </a>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleClose}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
