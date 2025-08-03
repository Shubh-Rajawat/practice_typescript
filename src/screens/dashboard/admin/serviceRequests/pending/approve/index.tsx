import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useState } from "react";
import {
  Breadcrumb,
  ButtonToolbar,
  Heading,
  IconButton,
  Stack,
  Text,
} from "rsuite";
import StackItem from "rsuite/esm/Stack/StackItem";
import certificateImage from "@/assets/certificate.png";
import Button from "@/components/button";
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";

export default function ApplyCertificate() {
  const { translation } = useContext(LanguageContext);
  const [view, setView] = useState("grid");
  const navigate = useNavigate();

  const certificates = [
    {
      name: "Local Individual",
      description: "Individual Certificate / 12 months",
      image: certificateImage,
    },
    {
      name: "Government Organization",
      description: "Government Organization Certificate / 12 months",
      image: certificateImage,
    }
  ];

  return (
    <>
      <Breadcrumb
        maxItems={5}
        onExpand={() => {
          console.log("call onExpand");
        }}
      >
        <Breadcrumb.Item>
          <IconButton
            icon={<Icon name="keyboard_backspace" />}
            size="xs"
            style={{ marginRight: ".5rem" }}
            appearance="subtle"
            onClick={() => navigate("/dashboard/certificates")}
          />
          <Link to="/dashboard/certificates">
            {translation.digital_certificates}
          </Link>
        </Breadcrumb.Item>
      </Breadcrumb>
      <Stack>
        <StackItem grow={1}>
          <Heading level={4}>All Certificates</Heading>
        </StackItem>
        <StackItem>
          <ButtonToolbar>
            <IconButton
              icon={<Icon name="grid_view" />}
              appearance={view === "grid" ? "primary" : "default"}
              onClick={() => setView("grid")}
              size="sm"
            />
            <IconButton
              icon={<Icon name="list_alt" />}
              appearance={view === "list" ? "primary" : "default"}
              onClick={() => setView("list")}
              size="sm"
            />
          </ButtonToolbar>
        </StackItem>
      </Stack>
      <div className="row">
        <div className="col-md-8">
          <div className="row " style={{ marginTop: "2.5rem" }}>
            {certificates.map((el, i) => {
              return (
                <div
                  className={`list-certificate-item col-md-${
                    view === "list" ? 12 : "6"
                  }`}
                >
                  <img src={el.image} alt={el.name} />
                  <div style={{ marginRight: "1rem", flex: 1 }}>
                    <Text weight="semibold">{el.name}</Text>
                    <Text muted>{el.description}</Text>
                  </div>
                  <Button
                    size="sm"
                    text={translation.apply}
                    onClick={() =>
                      navigate(`/dashboard/certificate/apply/${el.name}`)
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
