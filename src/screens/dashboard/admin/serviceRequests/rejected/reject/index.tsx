import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useState } from "react";
import {
  ButtonToolbar,
  Heading,
  IconButton,
  Stack,
  Text,
  Breadcrumb,
} from "rsuite";
import StackItem from "rsuite/esm/Stack/StackItem";
import certificateImage from "@/assets/stamp.png";
import Button from "@/components/button";
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";

export default function RejectRequest() {
  const { translation } = useContext(LanguageContext);
  const [view, setView] = useState("grid");
  const navigate = useNavigate();

  const certificates = [
    {
      name: "The stamp with the Seal of the Republic",
      description:
        "All ministries, agencies, local government bodies, public schools, subsidiary schools, public hospitals and subsidiary hospitals, etc,...",
      image: certificateImage,
    },
    {
      name: "Government Organization",
      description: "Government Organization Certificate / 12 months",
      image: certificateImage,
    },
    {
      name: "The stamp to certify payment of fees",
      description: "All notaries",
      image: certificateImage,
    },
    {
      name: "The stamp with the notary’s name",
      description: "All notaries",
      image: certificateImage,
    },
    {
      name: "Private Company",
      description: "All notaries",
      image: certificateImage,
    },
    {
      name: "The stamp to certify that copies of documents are true to their originals",
      description: "All notaries",
      image: certificateImage,
    },
    {
      name: "The stamp relating to certification of signatures",
      description: "All notaries",
      image: certificateImage,
    },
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
