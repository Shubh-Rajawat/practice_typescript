export const customFilter = (f: any) => {
  return f && Array.isArray(f) && f?.length > 0
    ? f[0]
    : typeof f === "string"
    ? f
    : undefined;
};
