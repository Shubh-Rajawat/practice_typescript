import { faceVerification, saveSelfie } from "@/api/selfie";
import { cropImage } from "@/utils/common/image/cropImage";
import toastMessage from "@/utils/common/toastMessage";
import { getStorage } from "@/utils/storage";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

export function useSelfie(webcamRef: any) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [status, setVerificationStatus] = useState({
    loading: false,
    verified: false,
    saving: false,
    failed: false,
  });
  const navigate = useNavigate();

  const capture = useCallback(async () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setVerificationStatus((prev) => ({ ...prev, loading: true }));
      setImgSrc(imageSrc);
      await onVerify(imageSrc);
    }
  }, [webcamRef]);

  const onVerify = async (imageSrc: string) => {
    try {
      const data = await faceVerification(imageSrc);
      setVerificationStatus((prev) => ({ ...prev, loading: false }));

      if (data.boundingBox && data.boundingBox.length > 0) {
        const croppedImgSrc = await cropImage(imageSrc, data.boundingBox[0]);
        setImgSrc(croppedImgSrc);
        setVerificationStatus((prev: any) => ({ ...prev, verified: true }));
      } else {
        setVerificationStatus((prev) => ({ ...prev, failed: true }));
        toastMessage("error", data.message);
      }
    } catch (error) {
      console.error("Face detection error:", error);
      setVerificationStatus((prev) => ({
        ...prev,
        loading: false,
        failed: true,
        verified: false,
      }));
    }
  };

  const onReloadCamera = () => {
    setImgSrc(null);
    setVerificationStatus((prev: any) => ({
      ...prev,
      verified: false,
      failed: false,
    }));
  };

  const onSaveSelfie = async () => {
    try {
      const applicantInformation = await getStorage("applicantInformation");
      if (!applicantInformation || !applicantInformation.preEnrollmentTempId)
        return toastMessage("error", "Missing applicant information");

      setVerificationStatus((prev: any) => ({ ...prev, saving: true }));
      await saveSelfie(imgSrc, applicantInformation.preEnrollmentTempId);
      setVerificationStatus((prev: any) => ({ ...prev, verified: true }));
      navigate("/pre-enrollment/action/otp-holder");
    } catch (error) {
      setVerificationStatus((prev: any) => ({
        ...prev,
        saving: false,
        failed: true,
        verified: false,
      }));
    }
  };

  return { imgSrc, status, capture, onSaveSelfie, onReloadCamera };
}
