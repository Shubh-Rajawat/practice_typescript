import Icon from "@/components/icon";
import { appointmentsData } from "@/constants/dummy/appointments";
import { LanguageContext } from "@/context/LanguageContext";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ButtonToolbar, Header, Heading, IconButton, Loader, Text } from "rsuite";
import "./styles.css";
import List from "./list";
import ReviewHeader from "./Header";
import AppointmentAction from "./appointmentAction";
import { useFetchSingleRequest } from "@/hooks/useRequest";

function StartReview() {
  const [selectedData, setSelectedData] = useState<any>({});
  const { requestId } = useParams();

  const { requestInfo, loadingSingleRequest, fetchRequestData } =
    useFetchSingleRequest();

  const fetchData = () => {
    fetchRequestData(requestId || '');
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loadingSingleRequest) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "60vh" }}>
        <Loader size="lg" content="Loading request..." vertical />
      </div>
    );
  }

  return (
    <div className="review-request-container">
      <ReviewHeader selectedData={requestInfo?.data} />

      <hr />

      <AppointmentAction data={requestInfo?.data} refetch={fetchData} />

      <hr />

      <div>
        <List
          data={[
            ...(requestInfo?.data?.signedDocument ? [requestInfo?.data?.signedDocument] : []),
            ...(requestInfo?.data?.document ? [requestInfo?.data?.document] : []),
            ...(requestInfo?.data?.supporting_documents?.length > 0 ? requestInfo?.data?.supporting_documents : [])
          ]}
          totalPages={2}
          loading={false}
          fetchData={() => console.log("fetch")}
        />
      </div>
    </div>
  );
}

export default StartReview;
