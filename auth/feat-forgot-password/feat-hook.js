import { useRouter } from "next/router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForgotPassword } from "../domain/application";
import {
  IS_MOUNTED_STORE,
  IS_OTP_SENT_STORE,
  RESET_PASSWORD_TOKEN_STORE,
  routes,
} from "../../shared/domain/constants";
import {
  useSetStoreData,
  useStoreData,
} from "../../shared/domain/application/store";
import { parseError } from "../../shared/utils";

export const useFeatHook = () => {
  const mobileNumb = useRef(null);
  const { IS_MOUNTED, IS_OTP_SENT } = useStoreData([
    IS_MOUNTED_STORE,
    IS_OTP_SENT_STORE,
  ]);
  const setStoreData = useSetStoreData();
  const [formValue, setFormValue] = useState({
    email: "",
    phone: "",
    otp: "",
  });

  const [shouldVerify, setShouldVerify] = useState(false);
  const [loading, setLoading] = useState();

  const router = useRouter();
  const { sendOTP, verifyOTP } = useForgotPassword();
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);

  /**
   * sets formvalue based on the name attribute of the input
   */
  const handleChange = useCallback(
    /**
     *
     * @param {Event} event
     */
    (event) => {
      setFormValue({
        ...formValue,
        [event.target.name]: event.target.value,
      });
    },
    [formValue]
  );

  /**
   * specifically phone input
   * @param {string} number the value that comes from the phone number input
   */
  const handlePhoneChange = useCallback(
    (phone) => {
      setFormValue({
        ...formValue,
        phone: phone,
      });
    },
    [formValue]
  );

  /**
   * submit event handler that sends the email and phone to send otp
   */
  const handleSubmit = useCallback(
    /**
     *
     * @param {SubmitEvent} e
     */
    async (e) => {
      try {
        e.preventDefault();
        setErrorMessage("");
        setShowError(false);
        setLoading(true);
        if (shouldVerify) {
          const response = await verifyOTP({
            email: formValue.email.trim(),
            phone: formValue.phone.replaceAll(" ", ""),
            otp: formValue.otp,
          });
          if (response.token) {
            setStoreData(response.token, RESET_PASSWORD_TOKEN_STORE, true);
            router.push(routes.newPassword);
            return;
          }
          setLoading(false);
        } else {
          // only send otp whne should verify is false
          await sendOTP({
            email: formValue.email.trim(),
            phone: formValue.phone.replaceAll(" ", ""),
          });
          setLoading(false);
          setStoreData(
            {
              status: true,
              email: formValue.email.trim(),
              phone: formValue.phone.replaceAll(" ", ""),
            },
            IS_OTP_SENT_STORE,
            true
          );
          router.push(routes.emailSent);
          return;
        }
        throw "An error occurred";
      } catch (error) {
        setErrorMessage(parseError(error));
        setShowError(true);
        setLoading(false);
      }
    },
    [
      formValue.email,
      formValue.otp,
      formValue.phone,
      router,
      sendOTP,
      setStoreData,
      shouldVerify,
      verifyOTP,
    ]
  );

  // checks the route if verify_otp is true, this is needed for after a user has requested for otp and confirms if the user has recieved it
  useEffect(() => {
    const url = new URL(window.location.href).searchParams;
    const verify_otpurl = url.get("verify_otp");
    if (verify_otpurl === "true" && !shouldVerify) setShouldVerify(true);
    else if (shouldVerify && (verify_otpurl === "false" || !verify_otpurl))
      setShouldVerify(false);
  }, [shouldVerify, router]);

  // empties whatever was in the store regarding sending OTP or token recieved when OTP gets verified
  useEffect(() => {
    if (IS_MOUNTED) {
      setStoreData(null, IS_OTP_SENT_STORE, false);
      setStoreData("", RESET_PASSWORD_TOKEN_STORE, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [IS_MOUNTED]);

  useEffect(() => {
    if (IS_OTP_SENT)
      setFormValue({ email: IS_OTP_SENT.email, phone: IS_OTP_SENT.phone });
  }, [IS_OTP_SENT]);

  useEffect(() => {
    if (mobileNumb.current) {
      var event = new Event("change");
      mobileNumb.current.dispatchEvent(event);
    }
  }, []);

  return {
    state: {
      formValue,
      shouldVerify,
      loading,
      errorMessage,
      showError,
      mobileNumb,
    },
    actions: { handleSubmit, handleChange, handlePhoneChange },
  };
};
