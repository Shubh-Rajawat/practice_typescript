import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import Options from "./Options";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import { Text } from "rsuite";
import Loading from "@/components/loader";
import { sendOTP, verifyOTP } from "@/api/otp";
import { SendOTPType, VerifyOTPType } from "@/types/OTP";
import { useNavigate } from "react-router-dom";
import { InfoCardType } from "@/types/InfoCard";
import { getApplicantDetails } from "@/utils/common/applicant/info";
import { getStorage, setStorage } from "@/utils/storage";
import Modal from "@/components/Modal";
import Dependents from "@/screens/authentication/withIdentifier/dependents";
import CountdownTimer from "@/components/CountdownTimer";

type OTPType = {
  code: "";
};

export default function Code({
  verificationOptions,
  type,
  value,
}: {
  verificationOptions: any;
  type: string;
  value: string;
}) {
  const { translation } = useContext(LanguageContext);
  const [applicantInformation, setApplicantInformation] =
    useState<InfoCardType>();
  const [childListModal, setOpenChildrenModal] = useState(false);
  const [childrenData, setChildrenData] = useState<any[]>([]);
  const navigate = useNavigate();

  let retryIn;

  if (type === "phone") {
    const storedPhoneNumber = sessionStorage.getItem("phoneNumber");
    retryIn = storedPhoneNumber
      ? JSON.parse(storedPhoneNumber)?.retryIn || ""
      : "";
  }

  const { seconds, isRunning, startTimer, resetTimer } = useCountdownTimer(300);

  let validationSchema = Yup.object({
    code: Yup.number()
      .min(6, translation.otp_code_description)
      .required(translation.otp_code_required),
  });
  const [resending, setResending] = useState(false);

  useEffect(() => {
    !childListModal && startTimer();
    const fetchApplicantInformation = async () => {
      const { applicant } = await getApplicantDetails();
      if (applicant) {
        setApplicantInformation(applicant);
      }
    };

    fetchApplicantInformation();
  }, []);

  const formik = useFormik<OTPType>({
    initialValues: {
      code: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        if (!applicantInformation)
          return toastMessage(
            "error",
            translation.applicant_information_missing
          );

        let preEnrollmentTempId = applicantInformation.preEnrollmentTempId;

        let body: VerifyOTPType = {
          code: values.code,
          type,
          preEnrollmentTempId,
        };

        let selectedPhoneNumber = "";

        if (type === "phone") {
          const storedPhoneNumber = sessionStorage.getItem("phoneNumber");
          selectedPhoneNumber = storedPhoneNumber
            ? JSON.parse(storedPhoneNumber)?.key || ""
            : "";

          body.maskedPhoneNumberKey = selectedPhoneNumber;
        }

        if (type === "email-verification") {
          body.emailAddress = value;
        }

        const data = await verifyOTP(body);
        resetTimer();

        const applicantInfo = await getStorage("applicantInformation");

        //set data into local storage for further usage
        await setStorage(data.requestId, "requestId");
        await setStorage(type, "verificationType");

        if (!data.data)
          return toastMessage(
            "error",
            "Applicant information is not available: data.data"
          );

        await setStorage(
          { ...(applicantInfo || {}), ...data.data },
          "applicantInformation"
        );

        //check if is a child
        if (data.children) {
          setChildrenData(data.children);
          setOpenChildrenModal(true);
          return;
        }

        navigate(`/pre-enrollment/action/take/${data.requestId}`);
      } catch (error: any) {
        toastMessage("error", error);
        resetTimer();
      }
    },
  });

  const resend = () => {
    handleSendOTP();
  };

  const handleSendOTP = async () => {
    setResending(true);
    try {
      if (!applicantInformation)
        return toastMessage("error", translation.applicant_information_missing);

      let body: SendOTPType = {
        type,
        preEnrollmentTempId: applicantInformation.preEnrollmentTempId,
      };

      let selectedPhoneNumber: any = "";

      if (type === "phone") {
        const storedPhoneNumber = sessionStorage.getItem("phoneNumber");
        selectedPhoneNumber = storedPhoneNumber
          ? JSON.parse(storedPhoneNumber) || ""
          : "";

        body.maskedPhoneNumberKey = selectedPhoneNumber.key;
      }

      if (type === "email") {
        body.emailAddress = value;
      }

      await sendOTP(body);

      toastMessage(
        "success",
        `${translation.resend_code_success} ${
          type === "phone" ? selectedPhoneNumber.value : value
        }`
      );

      setResending(false);
      startTimer();
    } catch (error) {
      setResending(false);
    }
  };

  return (
    <>
      <Input
        name="code"
        label={translation.otp}
        placeholder={translation.enter_otp_code}
        required
        value={formik.values.code}
        onChange={(value) => formik.setFieldValue("code", value)}
        error={formik.errors.code}
        leftIcon="key"
        type="number"
        maxLength={6}
        rightContent={
          isRunning ? (
            <CountdownTimer initialDuration={seconds} />
          ) : (
            <>
              {resending ? (
                <Loading />
              ) : (
                <div onClick={resend}>
                  <Text className="textPrimary">
                    {translation.resend}
                  </Text>
                </div>
              )}
            </>
          )
        }
        helperText={
          !formik.values.code || formik.values.code === ""
            ? translation.otp_code_description
            : ""
        }
      />
      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.verify_otp}
            onClick={formik.handleSubmit}
            loading={formik.isSubmitting}
            disabled={formik.isSubmitting || formik.values.code === ""}
          />
        </div>
        <Options list={verificationOptions} />
      </center>

      {/* child modal starts */}
      <Modal
        show={childListModal}
        handleClose={() => setOpenChildrenModal(false)}
      >
        <Dependents
          data={childrenData}
          handleClose={() => setOpenChildrenModal(false)}
        />
      </Modal>
      {/* child modal end */}
    </>
  );
}
