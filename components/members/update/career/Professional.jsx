import { FormControl, OutlinedInput, TextField } from "@mui/material";
import React from "react";

const Professional = () => {
  return (
    <div>
      {/* form */}
      <div className="tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        <FormControl className="tw-space-y-2">
          <label htmlFor="occupation" className="tw-text-sm tw-font-normal">
            Occupation
          </label>
          <OutlinedInput id="occupation" placeholder="Occupation" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="employer" className="tw-text-sm tw-font-normal">
            Employer
          </label>
          <OutlinedInput id="employer" placeholder="Employer" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="position" className="tw-text-sm tw-font-normal">
            Position
          </label>
          <OutlinedInput id="position" placeholder="Position" type="text" />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="officeAddress" className="tw-text-sm tw-font-normal">
            Office Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id="officeAddress"
            placeholder="Office Address"
            type="text"
          />
        </FormControl>
      </div>
    </div>
  );
};

export default Professional;
