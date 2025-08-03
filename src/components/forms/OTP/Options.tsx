import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/header";
import { Text } from "rsuite";

export default function Options({
  list,
}: {
  list: {
    active: boolean;
    name: string;
    route: string;
  }[];
}) {
  const { translation } = useContext(LanguageContext);

  return (
    <div>
      <Header
        title={translation.other_verification_options}
        titleStyles={{ textAlign: "center" }}
        headerStyles={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          flex: 1,
        }}
      />
      {list &&
        list.map((el, i) => {
          if (el.active) return;
          return (
            <div style={{ marginBottom: 16 }}>
              <Link to={el.route} key={i}>
                <Text className="textBold textPrimary">{el.name}</Text>
              </Link>
            </div>
          );
        })}
    </div>
  );
}
