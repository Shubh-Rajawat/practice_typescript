import api from "..";
import toastMessage from "@/utils/common/toastMessage";

export const faceVerification = async (image: any) => {
  try {
    const options = {
      method: "POST",
      url: `/face-recognition/detect-face`,
      data: {
        image,
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const saveSelfie = async (image: any, preEnrollmentTempId: string) => {
  try {
    const options = {
      method: "POST",
      url: `/requests/selfie`,
      data: {
        selfie: image,
        preEnrollmentTempId,
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
