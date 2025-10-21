import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import { useForgotPassword } from "../domain/application";
import {
  useSetStoreData,
  useStoreData,
} from "../../shared/domain/application/store";
import {
  IS_MOUNTED_STORE,
  IS_OTP_SENT_STORE,
  RESET_PASSWORD_TOKEN_STORE,
} from "../../shared/domain/constants";
import { parseError } from "../../shared/utils";

export const useFeatHook = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);

  const { IS_MOUNTED, RESET_PASSWORD_TOKEN } = useStoreData([
    RESET_PASSWORD_TOKEN_STORE,
    IS_MOUNTED_STORE,
  ]);

  const clearData = useSetStoreData();

  const { resetPassword } = useForgotPassword();
  const router = useRouter();
  const [formValue, setFormValue] = useState({
    confirmPassword: "",
    password: "",
  });

  const handleChange = useCallback(
    (event) => {
      setFormValue({
        ...formValue,
        [event.target.name]: event.target.value,
      });
    },
    [formValue]
  );

  const handleShowPassword = useCallback(() => {
    setShowPassword(!showPassword);
  }, [showPassword]);
  const handleMouseDownPassword = useCallback((event) => {
    event.preventDefault();
  }, []);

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
        await resetPassword(formValue.password, formValue.confirmPassword);
        setIsSuccess(true);
        setLoading(false);
        clearData("", RESET_PASSWORD_TOKEN_STORE);
        clearData(null, IS_OTP_SENT_STORE);
      } catch (error) {
        console.error(error);
        setLoading(false);
        setErrorMessage(parseError(error));
        setShowError(true);
      }
    },
    [clearData, formValue.confirmPassword, formValue.password, resetPassword]
  );

  useEffect(() => {
    if (!RESET_PASSWORD_TOKEN && IS_MOUNTED && !isSuccess) router.back();
  }, [IS_MOUNTED, RESET_PASSWORD_TOKEN, isSuccess, router]);

  return {
    state: {
      showPassword,
      formValue,
      loading,
      isSuccess,
      showError,
      errorMessage,
    },
    actions: {
      handleChange,
      handleShowPassword,
      handleMouseDownPassword,
      handleSubmit,
    },
  };
};
