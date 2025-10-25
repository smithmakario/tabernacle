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
        // Handle Unboxed API error format
        if (
          error.response &&
          error.response.data &&
          error.response.data.errors
        ) {
          // Handle Laravel validation errors format: { "field": ["error1", "error2"] }
          const errors = error.response.data.errors;
          if (typeof errors === 'object') {
            const errorMessages = Object.values(errors).flat();
            return errorMessages.join(", ");
          }
          // Handle array format
          if (Array.isArray(errors) && errors.length > 0) {
            return errors.join(", ");
          }
        }
        
        // Handle general error message
        if (
          error.response &&
          error.response.data &&
          error.response.data.message
        ) {
          return error.response.data.message;
        }
        
        // Handle error field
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
  
  return "An unexpected error occurred";
};

export const getChurchName = () => {
  return "GLT Church";
};
