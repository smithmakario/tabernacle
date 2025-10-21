import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  OutlinedInput,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import maleHand from "../../public/login/maleHand.png";
import slant_logo from "../../public/login/slant_logo.png";
import { useFeatHook } from "./feat-hook";
import { useRouter } from "next/router";
import { routes } from "../../shared/domain/constants";

const FeatLogin = () => {
  const {
    state: {
      ChurchName,
      IS_MOUNTED,
      USER,
      showError,
      errorMessage,
      showPassword,
      loading,
    },
    actions: {
      handleSubmit,
      handleMouseDownPassword,
      handleShowPassword,
      setChurchUserCred,
    },
  } = useFeatHook();
  const router = useRouter();
  return (
    <>
      {IS_MOUNTED && !USER && (
        <div className="">
          {/* large screens */}
          <div className="tw-hidden md:tw-flex ">
            <div className="tw-relative tw-w-full">
              <div className="tw-relative tw-h-screen tw-w-full tw-overflow-hidden ">
                <Image
                  layout="fill"
                  objectFit="cover"
                  src={maleHand}
                  alt="login image"
                  priority={true}
                />
              </div>
              <div className="tw-absolute tw-bottom-0 tw-left-0 tw-h-1/3 tw-w-1/2 tw-overflow-hidden ">
                <Image
                  layout="fill"
                  objectFit="cover"
                  src={slant_logo}
                  alt="login image"
                  priority={true}
                />
              </div>
            </div>
            {/* login input */}

            <div className="tw-z-10 -tw-ml-[10rem] tw-flex tw-w-full tw-flex-col tw-items-center tw-justify-center tw-rounded-l-[10rem] tw-bg-white">
              <span className="tw-py-8 tw-text-center tw-text-3xl tw-font-extrabold tw-text-[#20A766]">
                Welcome to {ChurchName}
              </span>
              <form onSubmit={handleSubmit}>
                <div className="tw-w-[24rem] tw-max-w-xl">
                  <div className="tw-mx-4 tw-flex tw-w-full tw-flex-col tw-items-center tw-space-y-2">
                    {showError && errorMessage && (
                      <p className="tw-align-top tw-text-red-500 ">
                        {errorMessage}
                      </p>
                    )}
                    <div className="tw-flex tw-w-full tw-flex-col tw-space-y-1">
                      <span className="tw-text-sm tw-font-normal">
                        Email Address
                      </span>
                      <OutlinedInput
                        type="email"
                        // id='emailAddress'
                        name="emailAddress"
                        variant="outlined"
                        placeholder="Email Address"
                        onChange={(e) => {
                          setChurchUserCred((prevCred) => ({
                            ...prevCred,
                            email: e.target.value,
                          }));
                        }}
                      />
                    </div>
                    <div className="tw-flex tw-w-full tw-flex-col tw-space-y-1">
                      <span className="tw-text-sm tw-font-normal">
                        Password
                      </span>
                      <OutlinedInput
                        type={showPassword ? "text" : "password"}
                        // id='password'
                        name="password"
                        variant="outlined"
                        placeholder="Password"
                        endAdornment={
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="toggle password visibility"
                              onClick={handleShowPassword}
                              onMouseDown={handleMouseDownPassword}
                              edge="end"
                            >
                              {showPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        }
                        onChange={(e) => {
                          setChurchUserCred((prevCred) => ({
                            ...prevCred,
                            password: e.target.value,
                          }));
                        }}
                      />
                      <div className="tw-flex tw-justify-end tw-pt-1">
                        <Link href={routes.forgotPassword} passHref>
                          <a className="tw-text-xs tw-text-gray-400">
                            Forgot Password?
                          </a>
                        </Link>
                      </div>
                    </div>
                    <div className="tw-flex tw-h-[6.5rem] tw-w-full tw-justify-center tw-py-8">
                      <Button
                        type="submit"
                        className=" tw-flex tw-h-full tw-w-full tw-gap-2 tw-rounded-full tw-bg-[#20A766] tw-capitalize tw-text-white hover:tw-bg-green-700"
                        disabled={loading}
                      >
                        Login
                        {loading && (
                          <CircularProgress size="1rem" color="inherit" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* smal screens */}
          <div className="tw-mx-2 tw-flex tw-h-screen tw-flex-col tw-items-center tw-justify-center tw-bg-white md:tw-hidden">
            <span className="tw-mx-2 tw-py-8 tw-text-center tw-text-2xl tw-font-extrabold tw-text-green-600 md:tw-text-3xl">
              Welcome to ChurchName
            </span>

            <div className="tw-mx-auto tw-w-full tw-max-w-lg ">
              <div className="tw-flex tw-w-full tw-flex-col tw-items-center tw-justify-center tw-space-y-2">
                <div className="tw-flex tw-w-full tw-flex-col tw-space-y-1">
                  <span className="tw-text-sm tw-font-normal">
                    Email Address
                  </span>
                  <OutlinedInput
                    type="email"
                    // id='emailAddress'
                    name="emailAddress"
                    variant="outlined"
                    placeholder="Email Address"
                  />
                </div>
                <div className="tw-flex tw-w-full tw-flex-col tw-space-y-1">
                  <span className="tw-text-sm tw-font-normal">Password</span>
                  <OutlinedInput
                    type={showPassword ? "text" : "password"}
                    // id='password'
                    name="password"
                    variant="outlined"
                    placeholder="Create Password"
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                </div>
                <div className="tw-flex tw-w-full tw-justify-center  tw-py-8">
                  <Button
                    // variant='contained'
                    onClick={() => router.push("/admin/dashboard")}
                    className="tw-w-full tw-rounded-full  tw-bg-green-600 tw-capitalize tw-text-white hover:tw-bg-green-700 "
                  >
                    Log In
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FeatLogin;
