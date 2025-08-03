import Card from "@/components/card";
import Loading from "@/components/loader";
import React from "react";

function SearchResult({
  loading,
  children,
}: {
  loading: boolean;
  data: any[];
  children: React.ReactNode;
}) {
  return (
    <div>
      {loading ? (
        <Card>
          <center>
            <Loading />
          </center>
        </Card>
      ) : (
        <>{children}</>
      )}
    </div>
  );
}

export default SearchResult;
