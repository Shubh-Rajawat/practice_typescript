import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import { Breadcrumb, IconButton, Text } from "rsuite";
import certificateImage from "@/assets/certificate.png";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./styles.css";
import ApplyCertificateSectionOneForm from "@/components/forms/applyCertficate";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import SelectDropdown from "@/components/select";

export default function ApproveRequestForm() {
  const { translation } = useContext(LanguageContext);
  const [view, setView] = useState("grid");
  const navigate = useNavigate();
  const { form } = useParams();
  const [selectedForm, setForm] = useState<any>({});

  const certificates = [
    {
      name: "Local Individual",
      description: "Individual Certificate / 12 months",
      image: certificateImage,
      note: "Certificate available on all transactions requiring general certificate",
    },
    {
      name: "Government Organization",
      description: "Government Organization Certificate / 12 months",
      image: certificateImage,
      note: "Certificate available on all transactions requiring general certificate",
    }
  ];

  useEffect(() => {
    for (let el of certificates) {
      if (el.name === form) {
        setForm(el);
      }
    }
  }, [form]);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_address_required)
      .typeError(translation.email_address_required),
    mobileNumber: Yup.string()
      .required(translation.mobile_number_required)
      .typeError(translation.mobile_number_required),
    raOffice: Yup.object()
      .required(translation.ra_office_required)
      .typeError(translation.ra_office_required),
  });

  const formik = useFormik<any>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
      } catch (error) {
        toastMessage("error", translation.login_failed);
      }
    },
  });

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
            onClick={() => navigate("/dashboard/apply/certificate")}
          />
          <Link to="/dashboard/apply/certificate">
            {translation.digital_certificates}
          </Link>
        </Breadcrumb.Item>
      </Breadcrumb>
      <div className="row">
        <div className="col-md-8">
          <div className="row mb-5">
            {selectedForm.name && (
              <div
                className={`list-certificate-item col-md-6
              }`}
              >
                <img src={selectedForm.image} alt={selectedForm.name} />
                <div style={{ marginRight: "1rem", flex: 1 }}>
                  <Text weight="medium">{selectedForm.name}</Text>
                  <Text muted>{selectedForm.description}</Text>
                  <Text muted>{selectedForm.note}</Text>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-12">
          <div className="mb-3">
            <Text weight="medium">
              SECTION 1: SUBSCRIBER/APPLICANT INFOMATION
            </Text>
          </div>
          <div className="col-md-6">
            <ApplyCertificateSectionOneForm {...formik} />
          </div>

          <div className="mb-3">
            <Text weight="medium">SECTION 2: RA office</Text>
          </div>
          <div className="col-md-6">
            <SelectDropdown
              options={[]}
              name="raOffice"
              label="Select the RA office that will review your documents. *"
              placeholder={translation.select}
              required
              value={formik.values.raOffice}
              onChange={(value) => formik.setFieldValue("raOffice", value)}
              error={formik.errors.raOffice}
              testId="raOffice"
            />
          </div>
          <div className="mb-3">
            <Text weight="medium">Upload Supporting Document(s)</Text>
            <Text className="text-danger">
              Please ensure to upload all required supporting documents here.
            </Text>
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
}
