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

server.interceptors.request.use((config) => {
  const user = getStoreFromLS(USER_STORE);
  if (
    user &&
    user.access_token &&
    config &&
    config.headers &&
    !config.headers.Authorization
  )
    config.headers.Authorization = `Bearer ${user.access_token}`;

  return config;
});
