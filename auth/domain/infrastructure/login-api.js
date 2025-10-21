import { server } from "../../../shared/domain/infrastructure/base";
import { authApis } from "../constants";

/**
 * function to make an api call to login
 * @param {churchUserCred} loginCred
 * @param {string} loginCred.email
 * @param {string} loginCred.password
 */
export const loginChurchUser = async ({ email, password }) => {
  const response = await server.post(authApis.login, {
    email,
    password,
  });

  if (response.data) {
    return response.data;
  } else throw response;
};
