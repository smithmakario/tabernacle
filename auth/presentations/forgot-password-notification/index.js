import Image from "next/image";
import mailSent from "../../../public/forgotPassword/mailSent.png";
import { Button, Typography } from "@mui/material";

export const ForgotPasswordNotification = ({
  handleSubmit = () => {},
  title = "",
  description = "",
  actionText = "",
}) => {
  return (
    <div>
      <div className="tw-mx-auto tw-flex tw-h-screen tw-max-w-screen-sm tw-flex-col tw-items-center tw-justify-center tw-px-3">
        <div className="  tw-items-centers tw-flex tw-w-full tw-flex-col tw-space-y-2">
          {/* Image */}
          <div className=" tw-relative tw-h-[15rem] tw-w-full sm:tw-h-[20rem]">
            <Image
              placeholder="blur"
              objectFit="contain"
              layout="fill"
              src={mailSent}
              alt="email sent"
            />
          </div>
          {/* title \ description */}
          <div className="tw-space-y-1 ">
            <Typography className="tw-font-fam1 tw-text-center tw-text-2xl tw-font-bold sm:tw-text-3xl">
              {title}
            </Typography>
            <Typography className="tw-font-fam1 tw-text-center tw-text-xs tw-text-gray-400 sm:tw-text-sm ">
              {description}
            </Typography>
          </div>

          {/* submit button */}
          <div className="tw-mt-10 tw-flex tw-w-full tw-justify-center  ">
            <Button
              onClick={handleSubmit}
              variant="text"
              className="tw-font-fam1 tw-w-[60%] tw-rounded-lg tw-bg-emerald-500 tw-py-2 tw-text-sm tw-font-bold tw-capitalize tw-text-white hover:tw-bg-emerald-600 md:tw-text-base "
              // type='submit'
            >
              {actionText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
