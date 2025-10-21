import { useRouter } from "next/router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { IS_OTP_SENT_STORE, routes } from "../../shared/domain/constants";
import { useStoreData } from "../../shared/domain/application/store";
/**
 *
 * @param {Boolean} shouldVerifyOTP this flag becomes true after a user has changed the password successfully while it's false when yuser requested for OTP to be sent to the user email
 * @returns
 */
export const useFeatHook = (shouldVerifyOTP = false) => {
  const [canRender, setCanRender] = useState(false);

  const router = useRouter();
  /**
   * @type {{email: string; phone: string; status: Boolean}}
   */
  const isOtpSent = useStoreData(IS_OTP_SENT_STORE);

  const title = useMemo(
    () =>
      !shouldVerifyOTP ? "Password reset email sent!" : "Password Changed",
    [shouldVerifyOTP]
  );
  const description = useMemo(
    () =>
      !shouldVerifyOTP
        ? "Check your email and follow the instructions to reset your password."
        : "Password changed successfully",
    [shouldVerifyOTP]
  );
  const actionText = useMemo(
    () => (!shouldVerifyOTP ? "Verify OTP" : "Back to login page"),
    [shouldVerifyOTP]
  );
  const handleSubmit = useCallback(() => {
    if (!shouldVerifyOTP)
      router.push(routes.forgotPassword + "?verify_otp=true");
    else router.push(routes.login);
  }, [router, shouldVerifyOTP]);

  // the
  useEffect(() => {
    if ((!isOtpSent || !isOtpSent.status) && !shouldVerifyOTP) {
      router.back();
    } else setCanRender(true);
  }, [isOtpSent, router, shouldVerifyOTP]);

  return {
    state: { title, description, actionText, canRender },
    actions: { handleSubmit },
  };
};
