import { fetchAccounts } from "@/api/accounts";
import { AccountType, GETParameters } from "@/types/Account";
import { useState } from "react";

export const useFetchAccounts = (type?: string) => {
  const [loadingAccounts, setLoadingAccounts] = useState(false);
  const [accountsData, setAccountsData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchAccountData = async (params?: GETParameters) => {
    setLoadingAccounts(true);

    try {
      const data : any | [AccountType] = await fetchAccounts(params);
      if (data && data?.data) {
        if (type === "dropdown") {
          const formatData = data?.data?.map((el: AccountType) => {
            return {
              ...el,
              label: el.firstName + " " + el.lastName,
              value: el.userId,
            };
          });
          console.log("Formatted Accounts data:", formatData);
          setAccountsData(formatData);
          setLoadingAccounts(false);

          return;
        }

        setAccountsData(data.data);

        setTotalPages(data.total);
      }
      setLoadingAccounts(false);
    } catch (error) {
      console.error("Failed to fetch account:", error);

      setLoadingAccounts(false);
    }
  };
  
  return { accountsData, loadingAccounts, fetchAccountData, setLoadingAccounts, totalPages };
};
