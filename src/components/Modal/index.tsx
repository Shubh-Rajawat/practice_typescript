import React from "react";
import "./styles.css";
// import { Modal as AppModal } from "react-bootstrap";
import { Modal as AppModal, Text } from "rsuite";

const Modal = ({
  title,
  show,
  handleClose,
  size,
  children,
  backdrop,
  role,
  description,
}: {
  title?: string | React.ReactNode;
  show: boolean;
  handleClose: () => void;
  size?: "lg" | "sm" | "xl" | "xs" | undefined;
  children: React.ReactNode;
  headerStyle?: React.CSSProperties;
  backdrop?: boolean | "static" | undefined;
  role?: string;
  description?: string;
}) => (
  <AppModal
    size={size}
    open={show}
    onClose={handleClose}
    backdrop={backdrop}
    role={role}
  >
    {/* {title && ( */}
    <AppModal.Header>
      <AppModal.Title>
        <div>
          <Text className="textBold">{title}</Text>
        </div>
      </AppModal.Title>
      {description && (
        <Text muted style={{ fontSize: 14 }}>
          {description}
        </Text>
      )}
    </AppModal.Header>
    {/* )} */}
    {children}
  </AppModal>
);

export default Modal;
