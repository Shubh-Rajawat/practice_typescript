import Card from "@/components/card";
import ChartGender from "@/components/card/chart";
import CardCount from "@/components/card/count";
import Header from "@/components/header";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";

function Counts({
  pending,
  rejected,
  verified,
  genderData,
  genderLabels,
}: {
  pending: number;
  rejected: number;
  verified: number;
  genderData: any[];
  genderLabels: string[];
}) {
  const { translation } = useContext(LanguageContext);

  return (
    <div className="row d-flex flex-column gap-4" data-testid="counts">
      <div className="col-md-12">
        <CardCount
          name={translation.pending_requests}
          count={pending}
          color="#078ECE"
        />
      </div>
      <div className="col-md-12">
        <CardCount
          name={translation.verified_identities}
          count={verified}
          color="#008000"
        />
      </div>
      <div className="col-md-12">
        <CardCount
          name={translation.rejected_identities}
          count={rejected}
          color="#FF6D00"
        />
      </div>
      <div className="col-md-12">
        <Card
          styles={{ minHeight: 458, boxShadow: "var(--card-shadow)" }}
          header={
            <Header
              containerStyles={{
                justifyContent: "center",
                backgroundColor: "transparent",
              }}
              title={translation.requests_per_gender}
              titleStyles={{
                fontSize: 16,
              }}
            />
          }
        >
          <ChartGender
            type="doughnut"
            name={translation.requests_per_gender}
            labels={genderLabels}
            chartData={genderData}
            backgroundColor={["#078ECE", "#FF6D00"]}
            borderColor={["#078ECE", "#FF6D00"]}
          />
        </Card>
      </div>
    </div>
  );
}

export default Counts;
