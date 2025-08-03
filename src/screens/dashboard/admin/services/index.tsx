import { useEffect } from "react";
import CustomTabs from "@/components/tabs";
import ENotaryServices from "./eNotaryServices";
import SignatureCertificates from "./signatureCertificates";
import Stamps from "./stamps";

function Services() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <CustomTabs
      options={[
        {
          title: "E-Notary Services",
          data: <ENotaryServices />,
        },
        {
          title: "Signature Certificates",
          data: <SignatureCertificates />,
        },
        {
          title: "Stamps",
          data: <Stamps />,
        },
      ]}
    />
  );
}

export default Services;
