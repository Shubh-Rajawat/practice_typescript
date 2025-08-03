import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import SelectDropdown from "@/components/select";
import Options from "../Options";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import Button from "@/components/button";
import { useNavigate } from "react-router-dom";
import { useFetchRandomSecurityQuestion } from "@/hooks/useSecurityQuestion";
import { SecurityQuestionTypes } from "@/types/SecurityQuestion";
import { verificationSecurityQuestion } from "@/api/security-questions";
import { getStorage, setStorage } from "@/utils/storage";
import Modal from "@/components/Modal";
import Dependents from "@/screens/authentication/withIdentifier/dependents";

type QuestionType = {
  question: string | null;
  answer: string;
};

export default function Question({
  verificationOptions,
}: {
  verificationOptions: any;
}) {
  const [documentType, setDocumentType] = useState();
  const [selectedQuestion, setSelectedQuestion] =
    useState<SecurityQuestionTypes | null>(null);
  const { translation } = useContext(LanguageContext);
  const [childListModal, setOpenChildrenModal] = useState(false);
  const [childrenData, setChildrenData] = useState<any[]>([]);
  const navigate = useNavigate();
  const { securityQuestions, loadingQuestions, fetchSecurityQuestionsData } =
    useFetchRandomSecurityQuestion();

  useEffect(() => {
    const handleFetchSecurityQuestion = async () => {
      const applicantInformation = await getStorage("applicantInformation");

      if (!applicantInformation)
        return toastMessage(
          "error",
          "Applicant Information is not available: preEnrollmentTempId"
        );
      fetchSecurityQuestionsData(applicantInformation.preEnrollmentTempId);
    };

    handleFetchSecurityQuestion();
  }, []);

  useEffect(() => {
    if (securityQuestions.length > 0) {
      const randomQuestion: any = securityQuestions[0];
      setSelectedQuestion(randomQuestion);
    }
  }, [securityQuestions]);

  let validationSchema = Yup.object({
    answer: Yup.string().required(translation.answer_required),
    question: Yup.string().required(translation.question_required),
  });

  const formik = useFormik<QuestionType>({
    initialValues: {
      question: selectedQuestion?._id || "",
      answer: "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { preEnrollmentTempId } = await getStorage(
          "applicantInformation"
        );

        if (!selectedQuestion)
          return toastMessage("error", translation.question_id_missing);

        const data: any = await verificationSecurityQuestion({
          preEnrollmentTempId,
          answers: [
            {
              questionId: selectedQuestion._id,
              answer: values.answer,
            },
          ],
        });

        const applicantInfo = await getStorage("applicantInformation");

        await setStorage(data.requestId, "requestId");
        await setStorage("secretQuestion", "verificationType");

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
        console.log("OTP verification failed", error);
      }
    },
  });
  return (
    <>
      <SelectDropdown
        options={securityQuestions}
        name="question"
        label={translation.question}
        placeholder={translation.select}
        required
        labelKey="name"
        valueKey="_id"
        value={formik.values.question}
        onChange={(question) => formik.setFieldValue("question", question)}
        error={formik.errors.question}
        loading={loadingQuestions}
        leftIcon="quiz"
        onSelect={(v: string, item: any) => setSelectedQuestion(item)}
      />
      {selectedQuestion && (
        <Input
          name="answer"
          type={selectedQuestion?.answerType || "text"}
          label={translation.answer}
          placeholder={translation.answer_placeholder}
          required
          value={formik.values.answer}
          onChange={(value) => formik.setFieldValue("answer", value)}
          error={formik.errors.answer}
          leftIcon="arrow_right_alt"
        />
      )}

      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.submit}
            onClick={formik.handleSubmit}
            loading={formik.isSubmitting}
            disabled={
              formik.isSubmitting
                ? true
                : formik.values.answer === ""
                ? true
                : false
            }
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
