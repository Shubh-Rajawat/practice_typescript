import { useEffect } from "react";
import CustomTabs from "@/components/tabs";
import PrivateNotaries from "./private";
import PublicNotaries from "./public";
import { Routes, Route } from "react-router-dom";
import NotaryDetail from "./private/detail";
import NotaryWorkflows from "./private/workflows";

function Notaries() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <Routes>
      <Route
        path="/"
        element={
          <CustomTabs
            options={[
              {
                title: "Private Notaries",
                data: <PrivateNotaries />,
              },
              {
                title: "Public Notaries",
                data: <PublicNotaries />,
              },
            ]}
          />
        }
      />
      <Route path=":applicationId" element={<NotaryDetail />} />
      <Route path="workflows" element={<NotaryWorkflows />} />
    </Routes>
  );
}

export default Notaries;
