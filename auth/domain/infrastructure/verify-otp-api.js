import { server } from "../../../shared/domain/infrastructure/base";
import { authApis } from "../constants";

/**
 * function to make an api call to verify OTP for a forgotten password
 * @param {{email:string; phone:string; otp:number}} userCred
 */
export const verifyOTPAPI = async ({ email, phone, otp }) => {
  const response = await server.post(authApis.verifyOtp, {
    email,
    phone,
    otp,
  });

  if (response.success) {
    return response.data;
  } else throw response;
};
