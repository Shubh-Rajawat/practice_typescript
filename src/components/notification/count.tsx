import "./styles.css";

function NotificationCount({ count }: { count: number }) {
  if (count > 0) {
    return (
      <div className="notificationCount">
        <span className="fontBold">{count}</span>
      </div>
    );
  }

  return <></>;
}

export default NotificationCount;
