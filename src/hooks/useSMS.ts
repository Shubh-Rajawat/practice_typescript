import { fetchSMSSettings, fetchSMSTemplates } from "@/api/sms";
import { useState } from "react";

export const useFetchSMSSettings = () => {
  const [loadingSmsSettings, setLoading] = useState(false);
  const [smsSettingsData, setData] = useState([]);

  const fetchSMSSettingsData = async () => {
    setLoading(true);

    try {
      const data = await fetchSMSSettings();

      if (data && data.data) {
        setData(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch sms settings:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    smsSettingsData,
    loadingSmsSettings,
    fetchSMSSettingsData,
    setLoading,
  } as const;
};

export const useFetchSMSTemplate = () => {
  const [loadingSmsSettings, setLoading] = useState(false);
  const [smsTemplateData, setData] = useState([]);

  const fetchSMSTemplateData = async () => {
    setLoading(true);

    try {
      const data = await fetchSMSTemplates();

      if (data && data.data) {
        setData(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch sms template:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchSMSTemplateData,
    loadingSmsSettings,
    smsTemplateData,
  } as const;
};
