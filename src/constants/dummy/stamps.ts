import gov from "@/assets/stamps/gov.png";
import copy from "@/assets/stamps/copy.png";
import issued from "@/assets/stamps/issued.png";
import notary from "@/assets/stamps/notary.png";
import paid from "@/assets/stamps/paid.png";
import truecopy from "@/assets/stamps/truecopy.png";
import moment from "moment";

export const stamps = [
  {
    name: "The stamp with the Seal of the Republic",
    status: "approved",
    stamp: gov,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp to certify that copies of documents are true to their originals",
    status: "approved",
    stamp: truecopy,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp to certify payment of fees",
    status: "approved",
    stamp: paid,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp relating to certification of signatures",
    status: "rejected",
    stamp: issued,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp relating to certification of signatures",
    status: "pending",
    stamp: notary,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp with the notary’s name",
    status: "approved",
    stamp: issued,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
  {
    name: "The stamp relating to free of charge delivery",
    status: "pending",
    stamp: copy,
    payment: {
      amount: 2500,
      paymentDate: moment().format("lll"),
    },
  },
];
