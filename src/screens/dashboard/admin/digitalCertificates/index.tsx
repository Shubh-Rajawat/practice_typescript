import { useEffect, useState } from "react";
import { clearStorage, getStorage } from "@/utils/storage";
import DigitalCertificates from "./certificates";
import DigitalStamps from "./stamps";
import CustomTabs from "@/components/tabs";

function HomeDigitalCertificates() {
  const [user, setUser] = useState<any>({});

  useEffect(() => {
    const getUserInfo = async () => {
      const user = await getStorage();
      setUser(user);
    };

    getUserInfo();
  }, []);

  const fetchData = async () => {};

  return (
    <CustomTabs
      options={[
        {
          title: "Digital Certificates",
          data: <DigitalCertificates />,
        },
        {
          title: "Digital Stamps",
          data: <DigitalStamps />,
        },
      ]}
    />
  );
}

export default HomeDigitalCertificates;
