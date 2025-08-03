import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import api from "@/api";
import { RoleType } from "@/types/ROLE";
import AccessRightForm from "@/components/forms/accessRole/accessRights";

export default function AddAccessRight({
  handleClose,
  selectedData,
  fetchData,
}: {
  handleClose: () => void;
  selectedData?: RoleType;
  fetchData?: () => void;
}) {
  const { translation } = useContext(LanguageContext);

  const validationSchema = Yup.object({
    roleId: Yup.string()
      .required(translation.role_required)
      .typeError(translation.role_required),
    permissions: Yup.array()
      .required(translation.permissions_required)
      .typeError(translation.permissions_required),
  });

  const formik = useFormik<{
    permissions: any;
    roleId: "";
    module?: string;
    modifyPermission?: any;
  }>({
    initialValues: {
      roleId: "",
      permissions: {},
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        let method = "POST",
          url = `/configuration/access-rights`,
          body = {
            roleId: values.roleId,
            permissions: values.permissions,
          };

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

  useEffect(() => {
    if (selectedData && selectedData._id) {
      formik.setValues({
        roleId: selectedData?.role?._id,
        module: selectedData.module,
        modifyPermission: {
          delete: selectedData.delete,
          get: selectedData.get,
          post: selectedData.post,
          update: selectedData.update,
        },
        permissions: [
          {
            delete: selectedData.delete,
            get: selectedData.get,
            post: selectedData.post,
            update: selectedData.update,
            module: selectedData.module,
          },
        ],
      });
    }
  }, [selectedData]);

  const onSuccess = async (data: any) => {
    toastMessage("success", data.message);
    handleClose && handleClose();
    fetchData && fetchData();
  };

  return <AccessRightForm {...formik} handleClose={handleClose} />;
}
