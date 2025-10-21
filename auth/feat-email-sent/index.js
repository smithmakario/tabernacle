import React from "react";

import { useFeatHook } from "./feat-hook";
import { ForgotPasswordNotification } from "../presentations";
const FeatEmailSent = ({ shouldVerifyOTP = false }) => {
  const {
    state: { title, description, actionText, canRender },
    actions: { handleSubmit },
  } = useFeatHook(shouldVerifyOTP);
  return (
    <>
      {canRender && (
        <ForgotPasswordNotification
          title={title}
          description={description}
          actionText={actionText}
          handleSubmit={handleSubmit}
        />
      )}
    </>
  );
};

export default FeatEmailSent;
