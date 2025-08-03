import toastMessage from "@/utils/common/toastMessage";
import { GETParameters, GETSelfieParameters } from "@/types/Request";
import api from "..";
import { customFilter } from "@/utils/common/customFilter";
import { defineAccess } from "@/utils/common/permissions";
import { getStorage } from "@/utils/storage";
import moment from "moment";

export const fetchRequests = async (params?: GETParameters & { page?: number }) => {
  try {
    // Check access permissions
    const hasAccess = defineAccess({ action: "view", resource: "notary_services" });
    if (!hasAccess) return;

    const { account } = await getStorage();

    let url = `dossiers`;
    let {
      page = 1,
      limit = 20,
      status,
    } = params || {};


    const options = {
      method: "GET",
      url,
      params: {
        page,
        limit,
        status
      },
    };

    return await api(options);
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchSingleRequest = async (id: string) => {
  try {
    const options = {
      method: "GET",
      url: `/dossiers/${id}`,
    };

    return await api(options);
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const createRequest = async (params: any) => {
  try {
    const options = {
      method: "POST",
      url: `/requests`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};

//FOR ADMIN ONLY
export const adminUpdateRequest = async (id: string, params: any) => {
  try {
    const options = {
      method: "PATCH",
      url: `/requests/${id}/review`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

//PUBLIC UPDATE API
export const publicUserUpdateRequest = async (id: string, params: any) => {
  try {
    const options = {
      method: "PATCH",
      url: `/requests/${id}`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// without identifier api
export const fetchRequestsNoIdentifier = async (params?: GETParameters) => {
  try {
    let url = `/requests/no-identifier`;

    if (params && params.id) {
      url += `/${params.id}`;
    }
    const options = {
      method: "GET",
      url,
      params,
    };
    const data = await api(options);
    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const createRequestNoIdentifier = async (params: any) => {
  try {
    const options = {
      method: "POST",
      url: `/requests/without-identifier`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};

export const createRequestForChild = async (
  tempId: string,
  params: {
    placeOfBirth: string;
    countryOfDomicile: string;
    nationality: string;
  }
) => {
  try {
    const options = {
      method: "POST",
      url: `/requests/create-by-temp-id/${tempId}`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

//Public api used to search request data by requestNo
export const fetchAndSearchRequestsByRequestNo = async (requestNo?: string) => {
  try {
    let url = `/requests/request-no/${requestNo}`;

    const options = {
      method: "GET",
      url,
    };

    const { data } = await api(options);

    return data ? [data] : [];
  } catch (error) {
    throw error;
  }
};

//selfie verification api
export const fetchSelfieVerification = async (params?: GETSelfieParameters) => {
  try {
    let url = `/requests/temp`;

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    if (params && params.endDate) {
      params.endDate = moment(params?.endDate)
        .endOf("D")
        .format("YYYY-MM-DD HH:mm");
    }

    const options = {
      method: "GET",
      url,
      params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};

export const approveSelfieVerificationRequest = async (
  preEnrollmentTempId: string
) => {
  try {
    let url = `/requests/skip-face-verification/approve`;

    const options = {
      method: "POST",
      url,
      data: {
        preEnrollmentTempId,
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};

export const rejectSelfieVerificationRequest = async (
  preEnrollmentTempId: string,
  rejectComment: string
) => {
  try {
    let url = `/requests/skip-face-verification/reject`;

    const options = {
      method: "POST",
      url,
      data: {
        preEnrollmentTempId,
        rejectComment,
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};

export const fetchRedFlags = async (requestId: string) => {
  try {
    let url = `/requests/${requestId}/edits-major-deviations`;

    const options = {
      method: "GET",
      url,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    throw error;
  }
};
