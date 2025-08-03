export default (str: string) => {
    if (!str) return ""; // Handle empty strings

  return str
    .split("_") // Split by underscore
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize each word
    .join(" "); // Join words with a space
  };
  