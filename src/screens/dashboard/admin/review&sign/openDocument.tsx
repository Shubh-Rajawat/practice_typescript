import { appointmentsData } from "@/constants/dummy/appointments";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import { Panel, Text } from "rsuite";
import "./styles.css";
import Icon from "@/components/icon";

function OpenDocument({
  requestId,
  documentId,
}: {
  requestId: string;
  documentId: string;
}) {
  const [selectedData, setSelectedData] = useState({});
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const { translation } = useContext(LanguageContext);

  // Fetch selected data and document
  useEffect(() => {
    const item = appointmentsData.find((el) => el._id === requestId);
    if (item) {
      const document = item.documents.find((doc) => doc._id === documentId);
      if (document) {
        setSelectedDocument(document);
        setSelectedData(item);
      }
    }
  }, [requestId, documentId]);

  return (
    <div className="document-viewer-container">
      {/* Document Info Header */}
      <Panel bordered style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Icon name="description" />
          <div>
            <Text 
              weight="semibold" 
              size="lg"
              style={{
                fontFamily: '-apple-system, "system-ui", Arial, Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", STXihei, sans-serif',
                fontWeight: 700,
                fontSize: '18px',
                lineHeight: '24px'
              }}
            >
              {selectedDocument?.name}
            </Text>
            <br />
            <Text 
              muted
              style={{
                fontFamily: '-apple-system, "system-ui", Arial, Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", STXihei, sans-serif'
              }}
            >
              {selectedDocument?.size} • {selectedDocument?.format?.toUpperCase()}
            </Text>
          </div>
        </div>
      </Panel>

      {/* PDF Viewer Section */}
      <div className="document-view">
        {selectedDocument && (
          <div style={{ position: "relative", border: '1px solid #e9ecef', borderRadius: '8px', overflow: 'hidden' }}>
            {selectedDocument.format === "pdf" && (
              <>
                {/* PDF Viewer */}
                <iframe
                  src={`https://docs.google.com/gview?url=${selectedDocument.file}&embedded=true`}
                  width="100%"
                  height="600px"
                  title={selectedDocument.name}
                  style={{ zIndex: 1, border: 'none' }}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default OpenDocument;
