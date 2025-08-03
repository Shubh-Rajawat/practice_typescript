import {
  fetchAndSearchRequestsByRequestNo,
  fetchRedFlags,
  fetchRequests,
  fetchRequestsNoIdentifier,
  fetchSelfieVerification,
  fetchSingleRequest,
} from "@/api/requests";
import {
  GETParameters,
  GETSelfieParameters,
  RequestType,
} from "@/types/Request";
import { useState } from "react";

export const useFetchRequests = () => {
  const [loadingRequest, setLoading] = useState(false);
  const [requests, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchRequestsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRequests(params);
      if (resData && resData.data) {
        const formattedData = resData.data.data.map((item:any) => ({
          ...item,
          created_at: new Date(item.created_at).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          }),
        }));
        setData(formattedData);
        setTotalPages(resData.data.pagination.total_pages);
      }
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    requests,
    loadingRequest,
    fetchRequestsData,
    setLoading,
    totalPages,
  };
};

export const useFetchSingleRequest = () => {
  const [loadingSingleRequest, setLoading] = useState(false);
  const [requestInfo, setData] = useState<any>();

  const fetchRequestData = async (id: string) => {
    setLoading(true);

    try {
      const resData = await fetchSingleRequest(id);
      if (resData && resData.data) {
        setData(resData.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch single request:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    requestInfo,
    loadingSingleRequest,
    fetchRequestData,
    setLoading,
  };
};

export const useFetchNoIdentifierRequests = () => {
  const [loadingRequest, setLoading] = useState(false);
  const [requests, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchRequestsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRequestsNoIdentifier(params);
      if (resData && resData.data) {
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch no identifier requests:", error);

      setLoading(false);

      throw error;
    }
  };

  return {
    requests,
    loadingRequest,
    fetchRequestsData,
    setLoading,
    totalPages,
  };
};

//counts

export const useFetchAndCountPendingRequests = () => {
  const [loadingPendingRequest, setLoading] = useState(false);
  const [pendingRequests, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchPendingRequestsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRequests({
        ...params,
        status: "PENDING_REVIEW",
      });
      if (resData && resData.data) {
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    pendingRequests,
    loadingPendingRequest,
    fetchPendingRequestsData,
    totalPending: totalPages,
  };
};

export const useFetchAndCountApprovedRequests = () => {
  const [loadingApprovedRequest, setLoading] = useState(false);
  const [approvedRequests, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchApprovedRequestsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRequests({
        ...params,
        status: "APPROVED",
      });
      if (resData && resData.data) {
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    approvedRequests,
    loadingApprovedRequest,
    fetchApprovedRequestsData,
    totalApproved: totalPages,
  };
};

export const useFetchAndCountRejectedRequests = () => {
  const [loadingRejectedRequest, setLoading] = useState(false);
  const [rejectedRequests, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchRejectedRequestsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRequests({
        ...params,
        status: "REJECTED",
      });
      if (resData && resData.data) {
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    rejectedRequests,
    loadingRejectedRequest,
    fetchRejectedRequestsData,
    totalRejected: totalPages,
  };
};

export const useFetchRequestByRequestNo = () => {
  const [loadingSearchRequest, setLoading] = useState(false);
  const [requestInfo, setData] = useState<any[]>([]);

  const fetchAndSearchRequestData = async (requestNo?: string) => {
    setLoading(true);

    try {
      const data = await fetchAndSearchRequestsByRequestNo(requestNo);
      if (data) {
        setData(data);
      }
    } catch (error) {
      console.error("Failed to fetch requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSearchRequest,
    requestInfo,
    fetchAndSearchRequestData,
  };
};

//Selfie verification function
export const useFetchSelfieVerificationRequests = () => {
  const [loadingSelfieVerificationRequest, setLoading] = useState(false);
  const [selfieVerifications, setData] = useState<any[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchSelfieVerificationData = async (params?: GETSelfieParameters) => {
    setLoading(true);

    try {
      const data: any = await fetchSelfieVerification(params);
      if (data && data.data) {
        setData(data.data);

        setTotalPages(data.total);
      }
    } catch (error) {
      console.error("Failed to fetch selfie requests:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSelfieVerificationRequest,
    selfieVerifications,
    fetchSelfieVerificationData,
    totalPages,
  };
};

//Get red flags fields
export const useFetchRedFlags = () => {
  const [loadingRedFlags, setLoading] = useState(false);
  const [redFlags, setData] = useState<any[]>([]);

  const fetchRedFlagsData = async (requestId: string) => {
    setLoading(true);

    try {
      const data: any = await fetchRedFlags(requestId);
      if (data && data) {
        setData(data);
      }
    } catch (error) {
      console.error("Failed to fetch red flags:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingRedFlags,
    redFlags,
    fetchRedFlagsData,
  };
};
