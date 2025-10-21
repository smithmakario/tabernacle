import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Typography,
} from "@mui/material";
import React from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFeatHook } from "./feat-hook";
import FeatEmailSent from "../feat-email-sent";

const FeatNewPassword = () => {
  const {
    state: { showPassword, isSuccess, loading, errorMessage, showError },
    actions: {
      handleChange,
      handleMouseDownPassword,
      handleShowPassword,
      handleSubmit,
    },
  } = useFeatHook();
  return (
    <div>
      {" "}
      {!isSuccess && (
        <div className="tw-mx-auto tw-flex tw-h-screen tw-max-w-screen-sm tw-flex-col tw-items-center tw-justify-center tw-px-3">
          <div className="  tw-flex tw-w-full tw-flex-col tw-items-center tw-rounded-lg tw-border-x-0 tw-border-t-[8px] tw-border-b-0 tw-border-solid tw-border-emerald-600 tw-bg-white tw-p-4 tw-shadow-lg sm:tw-w-[80%]">
            {/* title \ description */}
            <div className="tw-space-y-1 ">
              <Typography className="tw-font-fam1 tw-text-center tw-text-2xl tw-font-bold sm:tw-text-3xl">
                Enter your new password
              </Typography>
              <Typography className="tw-font-fam1 tw-text-center tw-text-xs tw-text-gray-400 sm:tw-text-sm ">
                Your new password would be used to login to your account
              </Typography>
              {showError && errorMessage && (
                <Typography className="tw-font-fam1 tw-text-center tw-text-xs tw-text-red-500 sm:tw-text-sm ">
                  {errorMessage}
                </Typography>
              )}
            </div>
            {/* form */}
            <form
              className="tw-mt-8 tw-flex tw-w-full tw-flex-col tw-space-y-4  sm:tw-w-[70%]"
              onSubmit={handleSubmit}
            >
              {/* password */}
              <div className="tw-flex tw-flex-col tw-space-y-1">
                <label
                  htmlFor="password"
                  className="tw-font-fam1 tw-text-gray-500"
                >
                  Password
                </label>
                <OutlinedInput
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  onChange={handleChange}
                  size="small"
                  // placeholder='Password'
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? (
                          <VisibilityOff className="tw-text-sm md:tw-text-base" />
                        ) : (
                          <Visibility className="tw-text-sm md:tw-text-base" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                />
              </div>
              {/* confirm password */}
              <div className="tw-flex tw-flex-col tw-space-y-1">
                <label
                  htmlFor="confirmPassword"
                  className="tw-font-fam1 tw-text-gray-500"
                >
                  Confirm Password
                </label>
                <OutlinedInput
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  onChange={handleChange}
                  size="small"
                  // placeholder='Password'
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? (
                          <VisibilityOff className="tw-text-sm md:tw-text-base" />
                        ) : (
                          <Visibility className="tw-text-sm md:tw-text-base" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  }
                />
              </div>
              {/* submit button */}
              <div className="tw-mt-8 tw-flex tw-w-full tw-justify-center  ">
                <Button
                  variant="text"
                  className="tw-font-fam1 tw-flex tw-w-[60%] tw-gap-2 tw-rounded-lg tw-bg-emerald-500 tw-py-2 tw-text-sm tw-font-bold tw-capitalize tw-text-white hover:tw-bg-emerald-600 md:tw-text-base "
                  type="submit"
                  disabled={loading}
                >
                  Save{" "}
                  {loading && (
                    <CircularProgress color="inherit" size={"1rem"} />
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isSuccess && <FeatEmailSent shouldVerifyOTP />}
    </div>
  );
};

export default FeatNewPassword;
