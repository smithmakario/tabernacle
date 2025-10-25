import axios from "axios";
import { config } from "../../config";
import { getStoreFromLS, parseError } from "../../utils";
import { USER_STORE } from "../constants";

export const server = axios.create({
  baseURL: config.BASE_URL,
  timeoutErrorMessage: "Network Timeout",
});
server.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    throw parseError(error);
  }
);

server.interceptors.request.use((requestConfig) => {
  const user = getStoreFromLS(USER_STORE);
  
  // Add Authorization header if user is logged in
  if (
    user &&
    user.access_token &&
    requestConfig &&
    requestConfig.headers &&
    !requestConfig.headers.Authorization
  )
    requestConfig.headers.Authorization = `Bearer ${user.access_token}`;

  // Add tenant header for multi-tenancy
  if (config.TENANT_ID && requestConfig && requestConfig.headers) {
    requestConfig.headers['X-Tenant'] = config.TENANT_ID;
  }

  return requestConfig;
});
