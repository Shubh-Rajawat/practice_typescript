import { useState } from "react";
import toastMessage from "@/utils/common/toastMessage";
import { getStorage } from "@/utils/storage";

const useDownloadFile = () => {
  const [loading, setLoader] = useState(false);
  const [index, setIndex] = useState<any>();
  const downloadFile = async (url: string, fileName: string, index: number) => {
    const user = await getStorage();
    setIndex(index);
    try {
      setLoader(true);

      let headers: any = {
        Authorization: `Bearer ${user.accessToken}`,
      };

      if (process.env.VITE_API_KEY) {
        headers["x-nss-api-key"] = process.env.VITE_API_KEY;
      }

      if (process.env.VITE_API_SECRET_KEY) {
        headers["x-nss-api-secret-key"] = process.env.VITE_API_SECRET_KEY;
      }
      // Fetch the file from the given URL
      const response = await fetch(url, {
        headers,
      });

      // Check if the response is okay
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      // Get the blob from the response
      const blob = await response.blob();

      // Create a temporary URL for the blob
      const downloadUrl = URL.createObjectURL(blob);

      // Create a temporary anchor element to trigger the download
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = fileName; // Set the file name for download

      // Append the anchor to the document body and trigger the click
      document.body.appendChild(a);
      a.click();

      // Clean up the URL and remove the anchor element
      URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);
      setLoader(false);
    } catch (error) {
      toastMessage("error", error);
      setLoader(false);
    }
  };

  return {
    downloadFile,
    loading,
    index,
  };
};

export default useDownloadFile;
