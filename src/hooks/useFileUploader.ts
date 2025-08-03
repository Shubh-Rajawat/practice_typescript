import { handleUpload } from "@/api/media";
import { LanguageContext } from "@/context/LanguageContext";
import toastMessage from "@/utils/common/toastMessage";
import { useContext, useEffect, useRef, useState } from "react";

const MAX_FILE_SIZE_MB = 10; // Maximum file size in megabytes

export default () => {
  const { translation } = useContext(LanguageContext);
  // Reference to the file input element
  const fileRef = useRef<HTMLInputElement>(null);

  // State to store the URLs of selected files
  const [fileUrls, setFileUrls] = useState<string[]>([]);

  // State to store the selected files
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // State to hold error message for file size exceeding
  const [errorMessage, setErrorMessage] = useState<string>("");

  // State to indicate if files are being uploaded
  const [loading, setLoading] = useState<boolean>(false);

  // Function to open the file dialog
  const showOpenFileDialog = () => {
    if (fileRef && fileRef.current) {
      fileRef.current.click();
    }
  };

  // Function to handle file selection
  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);

      // Filter files based on file size
      const validFiles = filesArray.filter((file) => {
        const typeString = file?.type?.toString();
        if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
          setErrorMessage(
            `File "${file.name}" exceeds the maximum size of ${MAX_FILE_SIZE_MB}MB.`
          );
          return false;
        }

        if (!(typeString?.includes("image") || typeString?.includes("pdf"))) {
          setErrorMessage(`File with type "${file.type}" is not allowed.`);
          return false;
        }
        return true;
      });

      // Clear error message if all files are within size limit
      if (validFiles.length === filesArray.length) {
        setErrorMessage("");
      }

      // setSelectedFiles(validFiles);
      setSelectedFiles((prevFiles) => [...prevFiles, ...validFiles]);

      setLoading(true);

      // Generate object URLs for each selected file
      const urlsArray = await Promise.all(
        validFiles.map(async (file, index) => {
          try {
            const { data } = await handleUpload(file);

            toastMessage("success", translation.uploaded_success);

            return data;
          } catch (error) {
            toastMessage(
              "error",
              `Error uploading file "${file.name} ${error}":`
            );

            selectedFiles.splice(index, 1);
            setSelectedFiles(selectedFiles);
            return null;
          }
        })
      );

      setFileUrls((prevUrls) => [
        ...prevUrls,
        ...(urlsArray.filter((url) => url !== null) as string[]),
      ]);

      setLoading(false);
      // setFileUrls(urlsArray.filter((url) => url !== null) as string[]);
    }
    event.target.value = "";
  };

  // Clean up the object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      fileUrls.forEach(URL.revokeObjectURL);
    };
  }, [fileUrls]);

  // Function to remove a file from selectedFiles
  const handleRemoveFile = (index: number) => {
    const updatedFiles = [...selectedFiles];
    updatedFiles.splice(index, 1);
    setSelectedFiles(updatedFiles);
    const updatedUrls = [...fileUrls];
    updatedUrls.splice(index, 1);
    setFileUrls(updatedUrls);
  };

  return {
    selectedFiles,
    fileUrls,
    fileRef,
    showOpenFileDialog,
    handleChange,
    errorMessage,
    loading,
    setSelectedFiles,
    handleRemoveFile,
  };
};
