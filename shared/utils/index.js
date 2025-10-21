export * from "./store";

export function formatNumber(num) {
  return ("" + num).replace(
    /(\d)(?=(?:\d{3})+(?:\.|$))|(\.\d\d?)\d*$/g,
    function (m, s1, s2) {
      return s2 || s1 + ",";
    }
  );
}

export const parseError = (error) => {
  try {
    if (error) {
      if (typeof error.response !== "undefined") {
        if (
          error.response &&
          error.response.data &&
          error.response.data.errors
        ) {
          if (error.response.data.errors.length > 0) {
            return error.response.data.errors.join(", ");
          }
        }
        if (
          error.response &&
          error.response.data &&
          error.response.data.error
        ) {
          return error.response.data.error;
        }
      }
      if (typeof error.message !== "undefined") {
        return error.message;
      }

      if (typeof error === "string") {
        return error;
      }
    }
  } catch (err) {
    return "Failed to establish a network connection";
  }
};

export const getChurchName = () => {
  return "GLT Church";
};
