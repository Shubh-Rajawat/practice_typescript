import { useState } from "react";

interface PreviewData {
  fileType: string;
  file: string;
}

const useFilePreview = () => {
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);

  const loadFilePreview = (fileType: string, file: string) => {
    setPreviewData({ fileType, file });
  };

  const resetPreview = () => {
    setPreviewData(null);
  };

  return {
    previewData,
    loadFilePreview,
    resetPreview,
  };
};

export default useFilePreview;
