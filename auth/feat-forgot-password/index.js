import Link from "next/link";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  Button,
  CircularProgress,
  OutlinedInput,
  Typography,
} from "@mui/material";
import { MuiTelInput } from "mui-tel-input";
import { useFeatHook } from "./feat-hook";
import { routes } from "../../shared/domain/constants";

const FeatForgotPassword = () => {
  const { state, actions } = useFeatHook();
  return (
    <div>
      {/* back button to login page */}
      <div className="tw-flex tw-h-[10vh] tw-items-end tw-px-4 ">
        <div className="tw-flex tw-items-center tw-justify-center tw-text-xs md:tw-text-sm">
          <Link href="/login" passHref>
            <a className="tw-text-gray-400">
              <ArrowBackIcon />
            </a>
          </Link>
        </div>
      </div>
      <div className="tw-mx-auto tw-flex tw-h-[90vh] tw-max-w-screen-sm tw-flex-col tw-items-center tw-justify-center tw-px-3">
        <div className="  tw-flex tw-w-full tw-flex-col tw-items-center tw-rounded-lg tw-border-x-0 tw-border-t-[8px] tw-border-b-0 tw-border-solid tw-border-emerald-600 tw-bg-white tw-p-4 tw-shadow-lg sm:tw-w-[80%]">
          {/* title \ description */}
          <div className="tw-space-y-1 ">
            <Typography className="tw-font-fam1 tw-text-center tw-text-2xl tw-font-bold sm:tw-text-3xl">
              {state.shouldVerify ? "Verify OTP" : "Forgot Password"}
            </Typography>
            <Typography className="tw-font-fam1 tw-text-center tw-text-xs tw-text-gray-400 sm:tw-text-sm ">
              {state.shouldVerify
                ? "Enter your OTP here for veirification"
                : "Enter your email here and we'll forward you a link to reset your password"}
            </Typography>
            {state.showError && state.errorMessage && (
              <Typography className="tw-font-fam1 tw-text-center tw-text-xs tw-text-red-500 sm:tw-text-sm ">
                {state.errorMessage}
              </Typography>
            )}
          </div>
          <form className="tw-w-full" onSubmit={actions.handleSubmit}>
            <div className="tw-mt-8 tw-flex tw-w-full tw-flex-col tw-space-y-4">
              {/* otp */}

              {state.shouldVerify && (
                <div className="tw-flex tw-w-full tw-flex-col tw-space-y-1">
                  <label
                    htmlFor="email"
                    className="tw-font-fam1 tw-text-gray-500"
                  >
                    OTP
                  </label>
                  <OutlinedInput
                    id="otp"
                    name="otp"
                    type="text"
                    inputMode={"numeric"}
                    size="small"
                    onChange={actions.handleChange}
                  />
                </div>
              )}
              {/* email */}
              <div className="tw-flex tw-w-full tw-flex-col  tw-space-y-1">
                <label
                  htmlFor="email"
                  className="tw-font-fam1 tw-text-gray-500"
                >
                  Email
                </label>
                <OutlinedInput
                  id="email"
                  name="email"
                  type="email"
                  size="small"
                  onChange={actions.handleChange}
                  {...(state.formValue.email
                    ? { value: state.formValue.email }
                    : undefined)}
                />
              </div>

              <div className="tw-flex tw-w-full tw-flex-col  tw-space-y-1">
                <label
                  htmlFor="email"
                  className="tw-font-fam1 tw-text-gray-500"
                >
                  Phone Number
                </label>
                <MuiTelInput
                  value={state.formValue.phone}
                  onChange={actions.handlePhoneChange}
                  size={"small "}
                  {...(state.formValue.email
                    ? { value: state.formValue.phone, ref: state.mobileNumb }
                    : undefined)}
                />
              </div>
            </div>
            <div className="tw-space-y-2">
              {state.shouldVerify && (
                <div className="tw-flex tw-justify-end tw-pt-1 tw-text-xs">
                  Click &nbsp;
                  <Link href={routes.forgotPassword} passHref>
                    <a className="tw-text-gray-400">here</a>
                  </Link>
                  &nbsp; to resend the OTP to your mail
                </div>
              )}
              <div className="tw-mt-8 tw-flex tw-w-full tw-justify-center">
                {/* submit button */}
                <Button
                  type={"submit"}
                  variant="text"
                  className="tw-font-fam1 tw-flex tw-w-[60%] tw-gap-2 tw-rounded-lg tw-bg-emerald-500 tw-py-2 tw-text-sm tw-font-bold tw-capitalize tw-text-white hover:tw-bg-emerald-600 md:tw-text-base "
                  disabled={state.loading}
                >
                  Next
                  {state.loading && (
                    <CircularProgress size={"1rem"} color="inherit" />
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FeatForgotPassword;
