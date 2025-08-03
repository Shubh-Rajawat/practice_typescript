import React, { useContext, useEffect, useState } from "react";
import Header from "../header";
import Icon from "../icon";
import "./styles.css";
import { UIFilterSectionType } from "@/types/Filters";
import { IconButton, Stack } from "rsuite";
import useScreenSize from "@/hooks/useScreenSize";
import Modal from "../Modal";
import { LanguageContext } from "@/context/LanguageContext";

function Filters({ sections = [], title }: UIFilterSectionType) {
  const { isPhone, isTablet } = useScreenSize();
  const [filterModal, setModal] = useState(false);
  const { translation } = useContext(LanguageContext);

  const [showMore, setShowMore] = useState(true);

  // useEffect(() => {
  //   setShowMore(isPhone ? false : true);
  // }, [isPhone]);

  return (
    <Stack wrap spacing={16} style={{ marginBottom: "1rem", padding: "16px" }}>
      {title && (
        <Stack.Item className="d-none d-md-block" >
          <div className="d-none d-md-block">
            <Header
              title={title}
              titleStyles={{
                color: "var(--text-color)",
                textTransform: "capitalize",
              }}
            />
          </div>
        </Stack.Item>
      )}

      {/* {(isPhone || isTablet) && (
        <IconButton
          icon={<Icon name="more_horiz" />}
          onClick={() => setModal(true)}
        />
      )} */}

      {showMore &&
        sections.map((el, i) => {
          return <React.Fragment key={i}>{el}</React.Fragment>;
        })}
      <Modal
        show={filterModal}
        handleClose={() => setModal(false)}
        title={translation.filter_by}
      >
        <Stack wrap spacing={16}>
          {sections.map((el, i) => {
            return <React.Fragment key={i}>{el}</React.Fragment>;
          })}
        </Stack>
      </Modal>
    </Stack>
  );
}

export default Filters;
