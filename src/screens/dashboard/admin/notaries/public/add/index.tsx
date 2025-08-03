import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import { AccountType } from "@/types/Account";
import AccountForm from "@/components/forms/account";
import api from "@/api";
import { CenterType } from "@/types/Center";
import { RoleType } from "@/types/ROLE";

export default function AddAccount({
  handleClose,
  getData,
  selectedData,
}: {
  handleClose: () => void;
  getData: () => void;
  selectedData?: AccountType;
}) {
  const { translation } = useContext(LanguageContext);

  const validationSchema = Yup.object({
    firstName: Yup.string().required(translation.first_name_required),
    lastName: Yup.string().required(translation.last_name_required),
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.first_name_required),
    phoneNumber: Yup.string().required(translation.phone_number_required),
    password: Yup.string()
      .min(8, translation.password_length)
      .when([], {
        is: () => !selectedData || !selectedData._id,
        then: (schema) => schema.required(translation.password_required),
        otherwise: (schema) => schema,
      }),
    // status: Yup.string()
    //   .required(translation.status_required)
    //   .typeError(translation.status_required),
  });

  const formik = useFormik<AccountType>({
    initialValues: {
      email: "",
      password: "",
      phoneNumber: "",
      firstName: "",
      lastName: "",
      center: "",
      accessRole: "",
      status: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        let method = "POST",
          url = `/accounts`,
          body = {
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            password: values.password,
            phoneNumber: values.phoneNumber,
            centerId: values?.center !== "" ? values.center : undefined,
            accessRoleId: values.accessRole,
            status: values.status,
          };

        if (!body.centerId) {
          delete body.centerId;
        }

        if (selectedData && selectedData._id) {
          delete body.password;
          method = "PATCH";
          url = `/accounts/${selectedData._id}`;
        }

        const options = {
          method,
          url,
          data: body,
        };

        const { data } = await api(options);
        onSuccess(data);
      } catch (error: any) {
        toastMessage("error", error);
      }
    },
  });

  const onSuccess = async (data: any) => {
    toastMessage("success", data.message);
    handleClose && handleClose();
    getData && getData();
  };

  const isCenterType = (center: any): center is CenterType => {
    return center && typeof center === "object" && "name" in center;
  };

  const isRoleType = (role: any): role is RoleType => {
    return role && typeof role === "object" && "name" in role;
  };

  useEffect(() => {
    if (selectedData && selectedData._id) {
      formik.setValues({
        firstName: selectedData.firstName,
        lastName: selectedData.lastName,
        email: selectedData.email,
        phoneNumber: selectedData.phoneNumber,
        center: isCenterType(selectedData?.center)
          ? selectedData?.center._id
          : "",
        accessRole: isRoleType(selectedData.accessRole)
          ? selectedData.accessRole?._id
          : "",
        password: "",
        status: selectedData.status,
      });
    }
  }, [selectedData]);

  return (
    <AccountForm
      {...formik}
      handleClose={handleClose}
      selectedData={selectedData}
    />
  );
}
