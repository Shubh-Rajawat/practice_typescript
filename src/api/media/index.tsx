import api from "..";

export const handleUpload = async (file: any) => {
  try {
    const options = {
      url: `/media`,
      method: "POST",
      data: {
        file,
      },
      headers: {
        "content-type": "multipart/form-data",
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    console.log("Error upload field", error);
    throw error;
  }
};

export const handleDownloadFile = async (fileName: string) => {
  try {
    const options = {
      url: `/media`,
      method: "GET",
      data: {
        fileName,
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    console.log("Error download file", error);
    throw error;
  }
};
