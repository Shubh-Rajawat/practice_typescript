import "./styles.css";
import { Loader } from "rsuite";

function Loading({
  className,
  size = "sm",
  isFullScreen,
}: {
  className?: string;
  size?: "lg" | "md" | "sm" | "xs";
  isFullScreen?: boolean;
}) {
  return (
    <div className={`${isFullScreen ? "fullscreen" : ""}`}>
      <Loader className={`loader ${className}`} size={size} />
    </div>
  );
}

export default Loading;
