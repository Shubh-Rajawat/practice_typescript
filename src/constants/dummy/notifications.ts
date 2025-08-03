import moment from "moment";

export const notificationData = [
  {
    _id: "abc123",
    subject: "Alerts",
    message: "You have 23 pending requests that are over 30 days old",
    status: "urgent",
    date: moment().format("lll"),
    url: "/dashboard/requests/pending",
  },
  {
    _id: "abc124",
    subject: "Password Reset Required",
    message: "Password need to be changed, will be expired soon",
    status: "urgent",
    date: moment().format("lll"),
    url: "/resetPassword/example@example.com",
  },
];
