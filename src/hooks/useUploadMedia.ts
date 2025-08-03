import { handleDownloadFile, handleUpload } from "@/api/media";
import toastMessage from "@/utils/common/toastMessage";
import { useState } from "react";

export const useUploadMedia = () => {
  const [loadingUpload, setLoading] = useState(false);

  const handleUploadMedia = async (file: any) => {
    setLoading(true);

    try {
      const resData = await handleUpload(file);

      setLoading(false);

      toastMessage("error", resData?.message);
    } catch (error) {
      console.error("upload media error:", error);
      setLoading(false);

      toastMessage("error", error);
    }
  };

  return {
    loadingUpload,
    handleUploadMedia,
  };
};

export const useDownloadMedia = () => {
  const [downloading, setLoading] = useState(false);

  const handleDownloadMedia = async (fileName: string) => {
    setLoading(true);

    try {
      const response = await handleDownloadFile(fileName);

      console.log("=================download media===================");
      console.log(response);
      console.log("====================================");

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch general analytics:", error);
      setLoading(false);
    }
  };

  return {
    downloading,
    handleDownloadMedia,
  };
};
