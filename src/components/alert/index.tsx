import "./styles.css";
import { AlertType } from "@/types/Alert";
import { Message } from "rsuite";

function Alert({
  title,
  type = "warning",
  message,
  centered,
  children,
  closable,
}: AlertType) {
  return (
    <Message
      showIcon
      type={type}
      header={title}
      centered={centered}
      closable={closable}
    >
      {message}
      {children}
    </Message>
  );
  // return (
  //   <div className={`alert alert-info alert-${variant}`} style={styles}>
  //     <div className="container">
  //       {icon && <Icon name={icon} />}
  //       <div className="alert-content">
  //         <p className={theme.textColor}>{message}</p>
  //       </div>
  //     </div>
  //   </div>
  // );
}

export default Alert;
