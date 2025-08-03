import { fetchAllNotaryApplication, forwardApplication } from "@/api/applications/notaries";
import { useEffect, useState } from "react";



export interface Application {
  id: number;
  applicationId: string;
  nationalId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
  email: string;
  resProvince: string;
  resDistrict: string;
  resSector: string;
  resCell: string;
  resVillage: string;
  officeProvince: string;
  officeDistrict: string;
  officeSector: string;
  officeVillage: string;
  documents: any;
  status: string;
  reviewNotes: string | null;
  currentStepOrder: number;
  createdAt: string;
  updatedAt: string;
  applicant: any;
  currentStep: any;
  reviewHistory: any[];
}

export const useAllNotaryApplication = () => {
  const [applications, setApplications] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const data = await fetchAllNotaryApplication();
      console.log("Fetched Applications:", data);
      setApplications(data);
    } catch (err) {
      console.error('Error fetching notary application workflow:', err);
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return {
    applications,
    loading,
    error,
    refetch: fetchApplications
  };
};


export const useMoveApplication = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [response, setResponse] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const moveApplication = async (payload: any) => {
    setLoading(true);
    try {
      const data = await forwardApplication(payload);
      console.log(data);
      setResponse(data);
      return data;
    } catch (error) {
      console.error('Failed to fetch institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    error,
    response,
    loading,
    moveApplication,
    setLoading,
  };
};