import {
  FormControl,
  FormControlLabel,
  MenuItem,
  OutlinedInput,
  Radio,
  RadioGroup,
  Select,
} from "@mui/material";
import React, { useState } from "react";

const membershipStatus = [
  {
    id: 0,
    value: "Select Membership Status",
  },
  {
    id: 1,
    value: "Member",
  },
  {
    id: 2,
    value: "Non-Member",
  },
];

const Department = () => {
  const [membershipStatusValue, setMembershipStatusValue] = useState(
    "Select Membership Status"
  );
  const [radioValue, setRadioValue] = useState("bornAgain");

  const handleRadio = (event) => {
    setRadioValue(event.target.value);
  };

  const handleMembershipStatus = (event) => {
    setMembershipStatusValue(event.target.value);
  };

  const controlProps = (item) => ({
    checked: radioValue === item,
    onChange: handleRadio,
    value: item,
    name: "color-radio-button-demo",
    inputProps: { "aria-label": item },
  });

  return (
    <div>
      {/* form */}
      <div className="tw-mt-5 tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        <FormControl className="tw-space-y-2">
          <label htmlFor="ministry" className="tw-text-sm tw-font-normal">
            Ministry
          </label>
          <OutlinedInput id="ministry" placeholder="Ministry" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label
            htmlFor="currentExtension"
            className="tw-text-sm tw-font-normal"
          >
            Current Extension
          </label>
          <OutlinedInput
            id="currentExtension"
            placeholder="Current Extension"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="departmentUnit" className="tw-text-sm tw-font-normal">
            Department/Unit
          </label>
          <OutlinedInput
            id="departmentUnit"
            placeholder="Department/Unit"
            type="text"
          />
        </FormControl>

        <FormControl className="tw-flex tw-w-full tw-justify-center md:tw-col-span-2">
          {/* <FormLabel id="spiritual" className="tw-pb-4 tw-text-gray-400">
            Select one option
          </FormLabel> */}
          <RadioGroup
            row
            aria-labelledby="spiritual"
            name="spiritual"
            className=""
            value={radioValue}
            onChange={handleRadio}
          >
            <FormControlLabel
              value="bornAgain"
              control={
                <Radio
                  {...controlProps("bornAgain")}
                  sx={{
                    color: "rgba(51, 51, 51, 1)",
                    "&.Mui-checked": {
                      color: "rgba(51, 51, 51, 1)",
                    },
                  }}
                />
              }
              label="Born Again"
              className="tw-flex-grow"
            />
            <FormControlLabel
              value="spiritFilled"
              control={
                <Radio
                  {...controlProps("spiritFilled")}
                  sx={{
                    color: "rgba(51, 51, 51, 1)",
                    "&.Mui-checked": {
                      color: "rgba(51, 51, 51, 1)",
                    },
                  }}
                />
              }
              label="Spirit Filled"
              className="tw-flex-grow"
            />
          </RadioGroup>
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label
            htmlFor="membershipStatus"
            className="tw-text-sm tw-font-normal"
          >
            Membership Status
          </label>
          <Select
            labelId="membershipStatus"
            id="membershipStatus"
            value={membershipStatusValue}
            onChange={handleMembershipStatus}
          >
            {membershipStatus.map((option) => (
              <MenuItem key={option.id} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="assignRole" className="tw-text-sm tw-font-normal">
            Assign Role
          </label>

          <OutlinedInput
            id="assignRole"
            type="text"
            placeholder="Assign Role"
          />
        </FormControl>
      </div>
    </div>
  );
};

export default Department;
