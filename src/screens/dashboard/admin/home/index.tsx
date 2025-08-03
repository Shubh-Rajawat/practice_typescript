import Counts from "./counts";
import DailyRequest from "./daily";
import Region from "./region";
import Filters from "@/components/filters";
// import ProvinceFilter from "@/components/filters/province";
import CenterFilter from "@/components/filters/institution";
import DateFilter from "@/components/filters/date";
import SearchFilter from "@/components/filters/search";
import Button from "@/components/button";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { FilterContext } from "@/context/FilterContext";
import { Avatar, Stack, Text, Panel, Placeholder } from "rsuite";
import { useNavigate } from "react-router-dom";
import { useFetchGeneralAnalytics } from "@/hooks/useAnalytics";
import Loading from "@/components/loader";
import {
  useFetchAndCountApprovedRequests,
  useFetchAndCountPendingRequests,
  useFetchAndCountRejectedRequests,
} from "@/hooks/useRequest";

function Home() {
  const navigate = useNavigate();
  const { filters = {} } = useContext(FilterContext);
  const { userLanguage } = useContext(LanguageContext);

  // Fetch analytics data
  const { data: generalAnalytics, loading: analyticsLoading } = useFetchGeneralAnalytics();
  const { data: approvedRequests } = useFetchAndCountApprovedRequests();
  const { data: pendingRequests } = useFetchAndCountPendingRequests();
  const { data: rejectedRequests } = useFetchAndCountRejectedRequests();

  useEffect(() => {
    // Potentially trigger any action based on filters
  }, [filters]);

  return (
    <Stack spacing={20} alignItems="center" style={{ padding: "20px" }}>
      <Avatar size="lg" src="/path/to/profile-image" alt="Profile Picture" />
      <Text h1>Welcome Back!</Text>
      <Text size="lg">
        Good to see you, {userLanguage === "en" ? "User" : "Utilisateur"}.
        Check today’s analytics and manage your requests below.
      </Text>

      {analyticsLoading ? (
        <Loading />
      ) : (
        <Panel bordered style={{ width: "100%", maxWidth: "800px" }}>
          <Stack spacing={30} justifyContent="space-around">
            <Counts data={generalAnalytics} />
            <DailyRequest approved={approvedRequests} pending={pendingRequests} rejected={rejectedRequests} />
            <Region />
          </Stack>
        </Panel>
      )}

      <Filters>
        <Stack spacing={10} wrap alignItems="flex-start">
          {/* <ProvinceFilter /> */}
          <CenterFilter />
          <DateFilter />
          <SearchFilter />
        </Stack>
      </Filters>

      <Button appearance="primary" size="lg" onClick={() => navigate("/dashboard")}>
        Go to Dashboard
      </Button>
    </Stack>
  );
}

export default Home;
