import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import { Breadcrumb, IconButton, Text, Modal, Button } from "rsuite";
import certificateImage from "@/assets/certificate.png";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./modernFormStyles.css";
import ApplyCertificateSectionOneForm from "@/components/forms/applyCertficate";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import SelectDropdown from "@/components/select";
import { createDigitalSignature } from "@/api/certificates";
import { getStorage } from "@/utils/storage";

export default function ApplyCertificateForm() {
  const { translation } = useContext(LanguageContext);
  const [view, setView] = useState("grid");
  const navigate = useNavigate();
  const { form } = useParams();
  const [selectedForm, setForm] = useState<any>({});
  const [showModal, setShowModal] = useState(false);
  const [videoConferenceLink, setVideoConferenceLink] = useState("");
  const [signatureImage, setSignatureImage] = useState<File | null>(null);
  const [signatureError, setSignatureError] = useState<string>("");
  const [isCreatingSignature, setIsCreatingSignature] = useState(false);
  const [pfxFile, setPfxFile] = useState<File | null>(null);
  const [pfxError, setPfxError] = useState<string>("");
  const [signaturePassword, setSignaturePassword] = useState<string>("");
  const [signatureType, setSignatureType] = useState<'personal' | 'official' | 'Role'>('personal');
  const [user, setUser] = useState<any>(null);

  const certificates = [
    {
      name: "Personal Identity Certificate",
      description: "For Individual Use / 12 months",
      image: certificateImage,
      note: "Certificate available on all transactions requiring general certificate",
    },
    {
      name: "Institutional Authority Certificate",
      description: "To be used by government officials / 12 months",
      image: certificateImage,
      note: "Certificate available on all transactions requiring general certificate",
    },
  ];

  // RA Office options
  const raOfficeOptions = [
    { label: 'MINIJUST', value: 'minijust' },
  ];

  useEffect(() => {
    // Get user information
    const getUserInfo = async () => {
      const userInfo = await getStorage();
      console.log('User Info:', userInfo);
      setUser(userInfo);
    };
    getUserInfo();

    for (let el of certificates) {
      if (el.name === form) {
        setForm(el);
      }
    }
  }, [form]);

  const validationSchema = Yup.object({
    applicantName: Yup.string().required(translation.applicant_name_required),
    nationalIdNumber: Yup.string().required(translation.national_id_number_required),
    mobileNumber: Yup.string().required(translation.mobile_number_required),
    confirmMobileNumber: Yup.string().required(translation.confirm_mobile_number_required),
    emailAddress: Yup.string().email(translation.invalid_email).required(translation.email_address_required),
    raOffice: Yup.object().required(translation.ra_office_required).typeError(translation.ra_office_required),
  });

  const formik = useFormik<any>({
    initialValues: {
      applicantName: "",
      nationalIdNumber: "",
      mobileNumber: "",
      confirmMobileNumber: "",
      emailAddress: "",
      raOffice: null,
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const randomMeetingId = Math.random().toString(36).substring(2, 10);
        const conferenceLink = `https://webextest.risa.gov.rw/call/${randomMeetingId}`;
        setVideoConferenceLink(conferenceLink);
        setShowModal(true);
      } catch (error) {
        toastMessage("error", translation.login_failed || "Submission failed. Please try again.");
      }
    },
  });

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleJoinConference = () => {
    window.open(videoConferenceLink, '_blank');
  };

  const handleCreateSignature = async () => {
    const userDetails = user?.user
    if (!pfxFile) {
      setPfxError("PFX file is required.");
      return;
    }
    if (!signatureImage) {
      setSignatureError("Signature image is required.");
      return;
    }
    if (!signaturePassword) {
      toastMessage("error", "Password is required.");
      return;
    }
    if (!user || !userDetails.userId) {
      toastMessage("error", "User not found. Please log in again.");
      return;
    }

    setPfxError("");
    setSignatureError("");
    setIsCreatingSignature(true);
    
    try {
      const response = await createDigitalSignature({
        pfxFile: pfxFile,
        signatureImage: signatureImage,
        password: signaturePassword,
        userId: userDetails.userId,
        type: signatureType === 'official' ? 'officialRole' : signatureType === 'Role' ? 'officialRole' : signatureType
      });
      
      toastMessage("success", "Digital signature created successfully!");
      
      // Optionally navigate to signatures list or another page
      // navigate("/dashboard/certificates");
      
    } catch (error: any) {
      toastMessage("error", error.message || "Failed to create digital signature");
    } finally {
      setIsCreatingSignature(false);
    }
  };

  return (
    <div className="digital-main-container">
      <div className="digital-card">
        <div className="digital-card-header">
          <span className="digital-icon">📄</span>
          <div>
            <h1>Apply for Certificate</h1>
            <p>Fill in the form to apply for your digital certificate</p>
          </div>
        </div>
        <div className="digital-card-body">
          <Breadcrumb maxItems={5}>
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
          <div className="digital-form-section">
            {selectedForm.name && (
              <div className="digital-form-certificate-info">
                <img src={selectedForm.image} alt={selectedForm.name} />
                <div>
                  <Text weight="medium">{selectedForm.name}</Text>
                  <Text muted>{selectedForm.description}</Text>
                  <Text muted>{selectedForm.note}</Text>
                </div>
              </div>
            )}
            <div className="digital-form-fields">
              <Text weight="medium" className="mb-3">
                SECTION 1: SUBSCRIBER/APPLICANT INFORMATION
              </Text>
              <ApplyCertificateSectionOneForm
                errors={formik.errors}
                handleSubmit={formik.handleSubmit}
                isSubmitting={formik.isSubmitting}
                values={formik.values}
                handleChange={formik.handleChange}
                setFieldValue={formik.setFieldValue}
              />
              <div className="form-group">
                <label>RA Office</label>
                <SelectDropdown
                  name="raOffice"
                  options={raOfficeOptions}
                  value={formik.values.raOffice}
                  onChange={value => formik.setFieldValue('raOffice', value)}
                  error={typeof formik.errors.raOffice === 'string' ? formik.errors.raOffice : ''}
                />
                {typeof formik.errors.raOffice === 'string' && <div className="form-error">{formik.errors.raOffice}</div>}
              </div>
              <div className="form-group">
                <label>PFX File <span style={{color: 'red'}}>*</span></label>
                <input
                  type="file"
                  accept=".pfx,.p12"
                  onChange={e => {
                    setPfxError("");
                    if (e.target.files && e.target.files[0]) {
                      setPfxFile(e.target.files[0]);
                    } else {
                      setPfxFile(null);
                    }
                  }}
                />
                {pfxError && <div className="form-error">{pfxError}</div>}
              </div>
              <div className="form-group">
                <label>Signature Image <span style={{color: 'red'}}>*</span></label>
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={e => {
                    setSignatureError("");
                    if (e.target.files && e.target.files[0]) {
                      setSignatureImage(e.target.files[0]);
                    } else {
                      setSignatureImage(null);
                    }
                  }}
                />
                {signatureError && <div className="form-error">{signatureError}</div>}
              </div>
              <div className="form-group">
                <label>Password <span style={{color: 'red'}}>*</span></label>
                <input
                  type="password"
                  value={signaturePassword}
                  onChange={e => setSignaturePassword(e.target.value)}
                  placeholder="Enter PFX password"
                />
              </div>
              <div className="form-group">
                <label>Signature Type <span style={{color: 'red'}}>*</span></label>
                <select
                  value={signatureType}
                  onChange={e => setSignatureType(e.target.value as 'personal' | 'official' | 'Role')}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                >
                  <option value="personal">Personal</option>
                  <option value="official">Official</option>
                  <option value="Role">Role</option>
                </select>
              </div>
              <Button
                appearance="primary"
                onClick={handleCreateSignature}
                loading={isCreatingSignature}
                style={{ marginBottom: 16 }}
              >
                {isCreatingSignature ? "Creating..." : "Apply Signature"}
              </Button>
              {/* Add more sections/fields here as needed, e.g. file upload, etc. */}
              <div className="form-actions">
                <Button appearance="primary" type="submit" disabled={formik.isSubmitting}>
                  {formik.isSubmitting ? translation.submitting || 'Submitting...' : translation.submit || 'Submit Application'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Video Conference Modal */}
      <Modal open={showModal} onClose={handleCloseModal}>
        <Modal.Header>
          <Modal.Title>Video Conference Required</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="video-conference-modal">
            <div className="confirmation-icon">
              <Icon name="check_circle" styles={{ color: "#4CAF50", fontSize: "48px" }} />
            </div>
            <Text style={{ fontSize: "16px", marginBottom: "15px" }}>
              Thank you for submitting your digital certificate application!
            </Text>
            <Text style={{ fontSize: "14px", marginBottom: "15px" }}>
              To complete the verification process, please join the video conference using the link below:
            </Text>
            <div style={{
              padding: "15px",
              backgroundColor: "#E3F2FD",
              borderRadius: "4px",
              marginBottom: "15px",
              borderLeft: "4px solid #2196F3"
            }}>
              <a
                href={videoConferenceLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#1976D2", wordBreak: "break-all" }}
              >
                {videoConferenceLink}
              </a>
            </div>
            <Text style={{ fontSize: "14px", color: "#757575" }}>
              Please note that a RISA PKI representative will visually verify your identity during the conference.
            </Text>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleCloseModal} appearance="subtle">
            Close
          </Button>
          <Button onClick={handleJoinConference} appearance="primary">
            Join Conference
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}