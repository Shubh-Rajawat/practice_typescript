import moment from "moment";
import Filters from "./filters";
import List from "./list";

function NotarizedDocuments() {
  const data = [
    {
      requestId: "1",
      documentId: "1",
      firstName: "John",
      lastName: "Doe",
      attachments: "1 Attachment(s)",
      service: "Authentication of deeds",
      status: "notarized",
      date: moment().format("lll"),
    },
    {
      requestId: "1",
      documentId: "1",
      firstName: "John",
      lastName: "Doe",
      attachments: "1 Attachment(s)",
      service: "Authentication of deeds",
      status: "notarized",
      date: moment().format("lll"),
    },
    {
      requestId: "1",
      documentId: "1",
      firstName: "John",
      lastName: "Doe",
      attachments: "1 Attachment(s)",
      service: "Authentication of deeds",
      status: "awaiting_MINAFFET_Confirmation",
      date: moment().format("lll"),
    },
    {
      requestId: "1",
      documentId: "1",
      firstName: "John",
      lastName: "Doe",
      attachments: "1 Attachment(s)",
      service: "Authentication of deeds",
      status: "awaiting_MINAFFET_Confirmation",
      date: moment().format("lll"),
    },
    {
      requestId: "1",
      documentId: "1",
      firstName: "John",
      lastName: "Doe",
      attachments: "1 Attachment(s)",
      service: "Authentication of deeds",
      status: "notarized",
      date: moment().format("lll"),
    },
  ];

  const fetchData = async () => {};

  return (
    <div className="row">
      <Filters fetchData={fetchData} data={data} />
      <div>
        <List
          data={data}
          loading={false}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default NotarizedDocuments;
