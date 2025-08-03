export default (str: string) => {
  const text = str?.toLowerCase() || "";
  const result = (text?.charAt(0)?.toUpperCase() || "") + (text?.slice(1) || "");

  return result;
};
