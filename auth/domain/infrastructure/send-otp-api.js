import { server } from "../../../shared/domain/infrastructure/base";
import { authApis } from "../constants";

/**
 * function to make an api call to send OTP for a forgotten password
 * @param {{email:string; phone:string}} userCred
 */
export const sendOTPAPI = async ({ email, phone }) => {
  const response = await server.post(authApis.sendOTP, {
    email,
    phone,
  });

  if (response.success) {
    return response.data;
  } else throw response;
};
