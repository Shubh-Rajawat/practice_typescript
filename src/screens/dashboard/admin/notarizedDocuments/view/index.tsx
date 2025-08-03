import { appointmentsData } from "@/constants/dummy/appointments";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReviewHeader from "../../review&sign/Header";
import { Avatar, ButtonToolbar, Stack, Tag, TagGroup, Text } from "rsuite";
import StackItem from "rsuite/esm/Stack/StackItem";
import Button from "@/components/button";
import { LanguageContext } from "@/context/LanguageContext";
import moment from "moment";
import Modal from "@/components/Modal";
import ShareForm from "@/components/forms/share";

function PreviewNotarizedDocument() {
  const { requestId, documentId } = useParams();
  const [selectedData, setSelectedData] = useState({});
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const { translation } = useContext(LanguageContext);
  const [openShare, setOpenShare] = useState(false);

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
    <div className="review-request-container">
      <ReviewHeader selectedData={selectedData} showBack />

      <div className="document-view">
        {selectedDocument && (
          <div style={{ position: "relative" }}>
            {selectedDocument.format === "pdf" && (
              <>
                {/* PDF Viewer */}
                <iframe
                  src={`https://docs.google.com/gview?url=${selectedDocument.file}&embedded=true`}
                  width="100%"
                  height="600px"
                  title={selectedDocument.name}
                  style={{ zIndex: 1 }}
                />
              </>
            )}
          </div>
        )}
      </div>
      <Stack style={{ paddingTop: "1rem" }}>
        <StackItem grow={1}>
          <Stack spacing={16}>
            <StackItem>
              <Avatar circle>JD</Avatar>
            </StackItem>
            <StackItem>
              <Text>Jhon Doe</Text>
              <Text muted>Private Notary</Text>
            </StackItem>
          </Stack>
        </StackItem>
        <StackItem grow={1}>
          <Stack spacing={32}>
            <StackItem>
              <Text>Notarized Date</Text>
              <Text muted>{moment().format("lll")}</Text>
            </StackItem>
            <StackItem>
              <TagGroup>
                <Tag color="green">{translation.notarized}</Tag>
              </TagGroup>
            </StackItem>
          </Stack>
        </StackItem>
        <StackItem>
          <ButtonToolbar>
            <Button
              text={"1/1" + translation.attachments}
              onClick={() => alert("Work in progress")}
              appearance="ghost"
              color="yellow"
            />
            <Button
              startIcon="videocam"
              text={translation.recorded_video}
              onClick={() => alert("Work in progress")}
              appearance="ghost"
              color="green"
            />
            <Button
              startIcon="share"
              text={translation.share}
              onClick={() => setOpenShare(true)}
            />
          </ButtonToolbar>
        </StackItem>
      </Stack>
      <Modal
        show={openShare}
        title={translation.share}
        handleClose={() => setOpenShare(false)}
      >
        <ShareForm handleClose={() => setOpenShare(false)} />
      </Modal>
    </div>
  );
}

export default PreviewNotarizedDocument;
