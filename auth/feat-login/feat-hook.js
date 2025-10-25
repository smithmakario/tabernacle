import { useCallback, useEffect, useState } from "react";
import {
  useSetStoreData,
  useStoreData,
} from "../../shared/domain/application/store";
import { useRouter } from "next/router";
import {
  IS_MOUNTED_STORE,
  USER_STORE,
  routes,
} from "../../shared/domain/constants";
import { useLogin } from "../domain/application";
import { getChurchName, parseError } from "../../shared/utils";
import toast from "react-hot-toast";

export const useFeatHook = () => {
  const [ChurchName, setChurchName] = useState("");
  const { USER, IS_MOUNTED } = useStoreData([USER_STORE, IS_MOUNTED_STORE]);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const storeUserInfo = useSetStoreData();
  const { login } = useLogin();
  const [loading, setLoading] = useState(false);

  const [churchUserCred, setChurchUserCred] = useState({
    password: "",
    email: "",
  });


  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const goToDahsboard = useCallback(() => {
    router.push(routes.dahsboard);
  }, [router]);

  /**
   * Handler function to called when login button gets clicked upon
   */
  const handleSubmit = useCallback(
    /**
     * @param {SubmitEvent} e
     */
    async (e) => {
      try {
        setLoading(true);
        e.preventDefault();
        const response = await login(churchUserCred);

        storeUserInfo(response, USER_STORE, true);
        setLoading(false);
        
        // Show success message
        toast.success("Login successful! Welcome back.");
        
        goToDahsboard();
      } catch (error) {
        setLoading(false);
        
        // Parse and show error message
        const errorMessage = parseError(error);
        toast.error(errorMessage || "Login failed. Please try again.");
      }
    },
    [churchUserCred, goToDahsboard, login, storeUserInfo]
  );

  useEffect(() => {
    // gets the church name to be used
    setChurchName(getChurchName());
  }, []);

  useEffect(() => {
    // redirect to dahsboard if user is still logged in
    if (IS_MOUNTED && USER) {
      goToDahsboard();
    }
  }, [IS_MOUNTED, USER, goToDahsboard]);

  useEffect(() => {
    storeUserInfo(true, IS_MOUNTED_STORE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [IS_MOUNTED]);

  return {
    state: {
      ChurchName,
      IS_MOUNTED,
      USER,
      showPassword,
      loading,
    },
    actions: {
      setChurchUserCred,
      handleShowPassword,
      handleMouseDownPassword,
      handleSubmit,
    },
  };
};
