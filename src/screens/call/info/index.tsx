import Button from "@/components/button";
import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import OpenDocument from "@/screens/dashboard/admin/review&sign/openDocument";
import { useContext, useState } from "react";
import { Drawer, IconButton } from "rsuite";

function ServiceInfo({
  openInfo,
  setOpenInfo,
}: {
  openInfo: boolean;
  setOpenInfo: (e: boolean) => void;
}) {
  const { translation } = useContext(LanguageContext);
  const [size, setSize] = useState("md");
  return (
    <Drawer
      open={openInfo}
      onClose={() => setOpenInfo(false)}
      size={size}
      full={window.innerWidth <= 768} // Full-screen drawer for mobile
      backdrop
    >
      <Drawer.Header>
        <Drawer.Title>{translation.info}</Drawer.Title>
        <Drawer.Actions>
          <IconButton
            circle
            icon={
              <Icon name={size === "lg" ? "fullscreen_exit" : "aspect_ratio"} />
            }
            onClick={() => setSize(size === "md" ? "lg" : "md")}
          />
        </Drawer.Actions>
      </Drawer.Header>
      <div style={{ padding: "1.5rem" }}>
        <OpenDocument requestId={"1"} documentId={"1"} />
      </div>
    </Drawer>
  );
}

export default ServiceInfo;
