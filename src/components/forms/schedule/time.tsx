import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect } from "react";
import SelectDropdown from "@/components/select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CenterType } from "@/types/Center";
import Button from "@/components/button";
import { Modal } from "rsuite";
import { useFetchScheduleTimeSlots } from "@/hooks/useScheduleTimeSlots";
import toastMessage from "@/utils/common/toastMessage";
import { getStorage, setStorage } from "@/utils/storage";
import { bookAppointment, updateAppointment } from "@/api/schedules";
import { useNavigate } from "react-router-dom";
import { sendSMS } from "@/api/sms";
import { sendEmail, sendEmailMessage } from "@/api/email";

type FormTypes = {
  handleClose: () => void;
  center?: any;
  appointmentDate: string;
  requestId?: string;
  scheduleId?: string;
  phoneNumber?: string;
  email?: string;
  dialCode?: string;
};

export default function TimeForm({
  handleClose,
  center,
  requestId,
  appointmentDate,
  scheduleId,
  phoneNumber,
  dialCode,
  email,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const { timeSlots, loadingTimeSlots, fetchScheduleTimeSlotsData } =
    useFetchScheduleTimeSlots("dropdown");
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    time: Yup.string().required(translation.preferred_time_required),
  });

  const formatPhoneNumber = () => {
    const _phoneNumber = dialCode ? dialCode + "" + phoneNumber : phoneNumber;
    return _phoneNumber;
  };

  const formik = useFormik<{ time: string }>({
    initialValues: {
      time: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const _requestId = requestId || (await getStorage("requestId"));

        if (!_requestId)
          return toastMessage(
            "error",
            "Required information are missing: Request ID"
          );
        if (!center)
          return toastMessage(
            "error",
            "Required information are missing: Center ID"
          );

        let data: any = {},
          message = "",
          subject = "";

        if (scheduleId) {
          data = await updateAppointment({
            appointmentDate,
            timeSlotId: values.time,
            centerId: center?._id || center || "",
            requestId: _requestId,
            scheduleId,
            status: "pending",
            phoneNumber: formatPhoneNumber(),
            email,
          });
        } else {
          data = await bookAppointment({
            appointmentDate,
            timeSlotId: values.time,
            centerId: center?._id || center || "",
            requestId: _requestId,
            phoneNumber: formatPhoneNumber(),
            email,
          });
        }

        if (data.data) {
          message = `Your appointment, No. ${data?.data?.appointmentNo}, is scheduled for ${data?.data?.appointmentDate} ${data?.data?.timeSlot?.time} at ${data?.data?.center?.name}. For any inquiries, please contact ${data?.data?.center?.contactNumber}`;
          subject = "Appointment scheduled successfully";
        }

        if (phoneNumber && phoneNumber !== "") {
          await sendSMS({
            phoneNumber: formatPhoneNumber() + "",
            textMessage: message,
          });
        }

        if (email && email !== "") {
          await sendEmailMessage({
            emailAddress: email,
            subject,
            content: message,
          });
        }

        toastMessage("success", data.message);

        navigate(`/pre-enrollment/action/schedule/success/${data.data._id}`);
      } catch (error: any) {}
    },
  });

  useEffect(() => {
    if (center) {
      const centerId = center._id || center || undefined;
      fetchScheduleTimeSlotsData({
        offset: 0,
        limit: 50,
        center: centerId ? [centerId] : [],
      });

      return;
    }

    toastMessage("error", translation.center_not_available);
  }, [center]);

  return (
    <>
      <div className="formBody">
        <SelectDropdown
          options={timeSlots}
          name="time"
          label={translation.available_time}
          type="time"
          required
          value={formik.values.time}
          onChange={(e) => formik.setFieldValue("time", e)}
          error={formik.errors.time}
          leftIcon="alarm"
          loading={loadingTimeSlots}
        />
        <Modal.Footer>
          <Button
            appearance="default"
            onClick={handleClose}
            text={translation.cancel}
          />
          <Button
            onClick={formik.handleSubmit}
            appearance="primary"
            text={translation.submit}
            loading={formik.isSubmitting}
          />
        </Modal.Footer>
      </div>
    </>
  );
}
