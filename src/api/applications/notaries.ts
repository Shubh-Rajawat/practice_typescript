import api from "..";

export const fetchAllNotaryApplication = async () => {
  try {
    const { data } = await api({
      method: 'GET',
      url: '/notary-applications',
    });
    return data;
  } catch (error) {
    console.error('Error fetching notary applications:', error);
    throw error;
  }
}; 
export const forwardApplication = async ({applicationId , reviewerId , comments , action} : any ) => {
  try {
    const { data } = await api({
      method: 'PATCH',
      url: `/notary-applications/${applicationId}/review`,
      data: {
        reviewerId,
        comments,
        action,
      }
    });
    return data;
  } catch (error) {
    console.error('Error forwarding  applications:', error);
    throw error;
  }
}; 


