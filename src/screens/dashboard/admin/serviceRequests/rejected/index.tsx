import { useEffect } from "react";
import Filters from "./filters";
import List from "./list";
import moment from "moment";
import gov from "@/assets/stamps/gov.png";
import copy from "@/assets/stamps/copy.png";
import issued from "@/assets/stamps/issued.png";
import notary from "@/assets/stamps/notary.png";
import paid from "@/assets/stamps/paid.png";
import truecopy from "@/assets/stamps/truecopy.png";

function RejectedRequests() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  const data = [
    {
      name: "Eric Mugabo",
      nid: "119950078234567",
      service: "Authentication of deed",
      document: "Property_Sale.pdf",
      date: "Nov 16, 2024",
      start_time: "9:00 AM",
      end_time: "9:15 AM",
      rejection_reason: "Document contains unauthorized alterations"
    },
    {
      name: "Jacqueline Mukashema",
      nid: "119880056789012",
      service: "Will certification",
      document: "Testament.pdf",
      date: "Nov 16, 2024",
      start_time: "10:00 AM",
      end_time: "10:30 AM",
      rejection_reason: "Required witnesses not present"
    },
    {
      name: "Vincent Nsengiyumva",
      nid: "119930034567890",
      service: "Land transfer deed",
      document: "Land_Sale.pdf",
      date: "Nov 16, 2024",
      start_time: "11:00 AM",
      end_time: "11:30 AM",
      rejection_reason: "Land title verification failed with MINIJUST"
    },
    {
      name: "Chantal Umutoni",
      nid: "120000012345678",
      service: "Authentication of signature",
      document: "Power_Of_Attorney.pdf",
      date: "Nov 16, 2024",
      start_time: "1:00 PM",
      end_time: "1:15 PM",
      rejection_reason: "ID verification unsuccessful with NIDA"
    },
    {
      name: "Prosper Bizimana",
      nid: "119960045678901",
      service: "Document authenticity",
      document: "Academic_Transcript.pdf",
      date: "Nov 16, 2024",
      start_time: "2:00 PM",
      end_time: "2:15 PM",
      rejection_reason: "Original document not provided for verification"
    },
    {
      name: "Florence Iradukunda",
      nid: "119990089012345",
      service: "Property sale deed",
      document: "House_Sale_Contract.pdf",
      date: "Nov 17, 2024",
      start_time: "9:00 AM",
      end_time: "9:30 AM",
      rejection_reason: "Missing spouse consent form for joint property"
    },
    {
      name: "Theophile Ndayisaba",
      nid: "119940023456789",
      service: "Condominium agreement",
      document: "Condo_Contract.pdf",
      date: "Nov 17, 2024",
      start_time: "10:00 AM",
      end_time: "10:30 AM",
      rejection_reason: "Incomplete building registration documentation"
    },
    {
      name: "Olive Uwase",
      nid: "120010067890123",
      service: "Copy issuance",
      document: "Business_Registration.pdf",
      date: "Nov 17, 2024",
      start_time: "11:00 AM",
      end_time: "11:15 AM",
      rejection_reason: "Authorization letter from company missing"
    },
    {
      name: "Felix Hakizimana",
      nid: "119970056789012",
      service: "Authentication of deed",
      document: "Partnership_Agreement.pdf",
      date: "Nov 17, 2024",
      start_time: "1:00 PM",
      end_time: "1:15 PM",
      rejection_reason: "Document not in official language (English/Kinyarwanda/French)"
    },
    {
      name: "Angelique Dusenge",
      nid: "119980034567890",
      service: "Will certification",
      document: "Last_Will.pdf",
      date: "Nov 17, 2024",
      start_time: "2:00 PM",
      end_time: "2:30 PM",
      rejection_reason: "Mental capacity assessment certificate expired"
    }
  ];

  return (
    <div className="row">
      <div data-testid="certificate-filters">
        <Filters data={data} loading={false} fetchData={fetchData} />
      </div>
      <div data-testid="certificate-list">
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

export default RejectedRequests;
