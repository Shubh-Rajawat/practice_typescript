const primaryColor = "#078ECE",
  primaryColor60 = "hsl(199, 93%, 42%, 0.6)",
  primaryColor10 = "hsl(199, 93%, 42%, 1)";

export default {
  light: {
    type: "light",
    primary: primaryColor,
    primary60: primaryColor60,
    primary10: primaryColor10,

    bgColor: "#FFFFFF",
    bgColor60: "#EFF7FB",
    bgColor10: "#FBFBFB",
    textColor: "#000000",
    borderColor: "#dddddd",

    // buttons colors
    defaultButtonColor: "#e3ecf2",
    defaultButtonTextColor: "#637186",

    lightGray: "#F9FAFA",
  },

  dark: {
    type: "dark",

    primary: primaryColor,
    primary60: primaryColor60,
    primary10: primaryColor10,

    bgColor: "#000",
    bgColor60: "#333",
    textColor: "#eeee",
    borderColor: "#dddddd",
  },
};
