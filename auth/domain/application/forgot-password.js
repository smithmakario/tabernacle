import { useCallback } from "react";
import { resetPasswordAPI, sendOTPAPI, verifyOTPAPI } from "../infrastructure";

export const useForgotPassword = () => {
  const sendOTP = useCallback(
    /**
     * domain function to send otp when user forgets password
     * @param {{email:string;phone:string}} userCred
     */
    async ({ email, phone }) => {
      if (email && phone) return sendOTPAPI({ email, phone });
      throw new Error("You need phone and email to send an OTP to you");
    },
    []
  );

  const verifyOTP = useCallback(
    /**
     * domain function to send otp when user forgets password
     * @param {{email:string;phone:string;otp:number}} userCred
     */
    async ({ email, phone, otp }) => {
      if (email && phone && otp) {
        if (String(otp).length === 6) {
          if (!isNaN(+otp)) {
            return verifyOTPAPI({ email, phone, otp });
          }
          throw new Error("OTP must be a number");
        }
        throw new Error("OTP must be six characters");
      }
      throw new Error("Information needed to verify otp is incomplete");
    },
    []
  );

  const resetPassword = useCallback(
    /**
     *  domain function to change new password after reset token has been gotten
     * @param {string} password
     * @param {string} confirm_password
     */
    async (password, confirm_password) => {
      if (password && confirm_password) {
        if (password === confirm_password) {
          return resetPasswordAPI({ password, confirm_password });
        }
        throw new Error("Passwords don't match");
      }
      throw new Error("Information needed to reset password is incomplete");
    },
    []
  );

  return {
    sendOTP,
    verifyOTP,
    resetPassword,
  };
};
