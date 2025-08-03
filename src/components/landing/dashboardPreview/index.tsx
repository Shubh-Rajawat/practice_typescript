import "./styles.css";
import imagePreview from "@/assets/preview-dashboard.png";

function Process() {
  return (
    <div className="dashboardPreview" data-testid="dashboard-preview-section">
      <img src={imagePreview} />
    </div>
  );
}

export default Process;
