import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonToolbar, Heading, IconButton, Header, Text } from "rsuite";

const StatusBadge = ({ status }: { status: string }) => {
  const getBadgeClass = (status: string) => {
    switch (status) {
      case 'DOSSIER_CREATED':
        return 'bg-secondary';
      case 'DOSSIER_ASSIGNED':
        return 'bg-info text-dark';
      case 'DOSSIER_UNDER_REVIEW':
        return 'bg-warning text-dark';
      case 'ADDITIONAL_INFO_REQUESTED':
        return 'bg-primary';
      case 'DOSSIER_APPROVED':
        return 'bg-success';
      case 'DOSSIER_REJECTED':
        return 'bg-danger';
      default:
        return 'bg-primary text-light';
    }
  };

  const formatLabel = (status: string) => {
    return status?.replace(/_/g, ' ').toLowerCase().replace(/(^\w)/, c => c.toUpperCase());
  };

  return (
    <span className={`badge ${getBadgeClass(status)}`}>
      {formatLabel(status)}
    </span>
  );
};

function ReviewHeader({
  selectedData,
  showBack,
}: {
  selectedData: any;
  showBack?: boolean;
}) {
  const navigate = useNavigate();
  const { translation } = useContext(LanguageContext);
  return (
    <div className="bg-white shadow-sm rounded p-2">
      <Header>
        {selectedData && selectedData._id && (
          <div className="header">
            {showBack && (
              <IconButton
                icon={<Icon name="keyboard_backspace" />}
                onClick={() => navigate(-1)}
                appearance="default"
                size="sm"
              />
            )}
            <div>
              <Heading level={5}>{selectedData.service_name}</Heading>
              <Text muted>{[selectedData.document,...(selectedData.supporting_documents?.length > 0 ? selectedData.supporting_documents:[])].length} File(s)</Text>
            </div>
            <ButtonToolbar>
              {/* <IconButton
                icon={<Icon name="arrow_drop_down" />}
                onClick={() => console.log("")}
                appearance="default"
                size="sm"
              /> */}
              <IconButton
                icon={<Icon name="sync" />}
                onClick={() => console.log("")}
                appearance="default"
                size="sm"
                circle
              />
            </ButtonToolbar>
          </div>
        )}
      </Header>
      <div className="mb-3">
        <div className="review-item-profile-item ">
          <Text className="title-name">{translation.from}</Text>
          <Text weight="semibold">
            {selectedData?.beneficiary?.name}
          </Text>
        </div>
        <div className="review-item-profile-item ">
          <Text className="title-name">{translation.phone_number}</Text>
          <Text weight="semibold">{selectedData?.beneficiary?.phone}</Text>
        </div>
        <div className="review-item-profile-item ">
          <Text className="title-name">{translation.amount}</Text>
          <Text weight="semibold">RWF {selectedData?.total_cost}</Text>
        </div>
        <StatusBadge status={selectedData?.current_state} />
      </div>
    </div>
  );
}

export default ReviewHeader;
