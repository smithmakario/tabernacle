import { RESET_PASSWORD_TOKEN_STORE } from "../../../shared/domain/constants";
import { server } from "../../../shared/domain/infrastructure/base";
import { getStoreFromLS } from "../../../shared/utils";
import { authApis } from "../constants";

/**
 * function to make an api call to reset password
 * @param {{password:string; confirm_password:string}} userCred
 */
export const resetPasswordAPI = async ({ password, confirm_password }) => {
  const token = getStoreFromLS(RESET_PASSWORD_TOKEN_STORE);
  const response = await server.post(
    authApis.resetPassword,
    {
      password,
      confirm_password,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (response.message) {
    return response.message;
  } else throw response;
};
