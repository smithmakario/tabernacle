import { useCallback } from "react";
import { loginChurchUser } from "../infrastructure";

export const useLogin = () => {
  const login = useCallback(
    /**
     *  domain function for the business
     * @param {{email:string; password:string}} churchUserCred
     * @returns
     */
    ({ email, password }) => {
      if (email && password) {
        return loginChurchUser({ email, password });
      }
      throw new Error("Email or Password can't be empty");
    },
    []
  );

  return {
    login,
  };
};
