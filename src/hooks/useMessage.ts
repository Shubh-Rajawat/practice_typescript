import { fetchMessageTemplate } from "@/api/messages/templates";
import { GETParameters } from "@/types/MessageTemplate";
import { useState } from "react";

export const useFetchMessageTemplates = () => {
  const [loadingMessageTemplate, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchMessageTemplateData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchMessageTemplate(params);

      if (data && data.data) {
        setData(data.data);

        setTotalPages(data.total);
      }
    } catch (error) {
      console.error("Failed to fetch document types:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    messagesTemplate: data,
    loadingMessageTemplate,
    fetchMessageTemplateData,
    setLoading,
    totalPages,
  };
};
