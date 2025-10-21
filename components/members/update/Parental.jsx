import React, { useState } from "react";
import {
  FormControl,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from "@mui/material";

const maritalStatuses = [
  { id: 0, value: "Select Marital Status" },
  { id: 1, value: "Single" },
  { id: 2, value: "Married" },
  { id: 3, value: "Divorced" },
  { id: 4, value: "Widowed" },
  { id: 5, value: "Separated" },
  { id: 6, value: "Common Law" },
  { id: 7, value: "Legally Separated" },
  { id: 8, value: "Annulled" },
  { id: 9, value: "Other" },
];

const Parental = () => {
  const [maritalStatusValue, setMaritalStatusValue] = useState(
    "Select Marital Status"
  );

  const handleMaritalStatus = (event) => {
    setMaritalStatusValue(event.target.value);
  };

  return (
    <div>
      {/* form */}
      <div className="tw-mt-5 tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        <FormControl className="tw-space-y-2">
          <label htmlFor="fatherName" className="tw-text-sm tw-font-normal">
            Father&apos;s Name
          </label>
          <OutlinedInput
            id="fatherName"
            placeholder="Father's Name"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="motherName" className="tw-text-sm tw-font-normal">
            Mother&apos;s Name
          </label>
          <OutlinedInput
            id="motherName"
            placeholder="Mother's Name"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label
            htmlFor="fatherOccupation"
            className="tw-text-sm tw-font-normal"
          >
            Father&apos;s Occupation
          </label>
          <OutlinedInput
            id="fatherOccupation"
            placeholder="Father's Occupation"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="parentEmail" className="tw-text-sm tw-font-normal">
            Parent&apos;s Email
          </label>

          <OutlinedInput
            id="parentEmail"
            type="email"
            placeholder="Parent's Email"
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label
            htmlFor="parentPhoneNumber"
            className="tw-text-sm tw-font-normal"
          >
            Parent Phone Number
          </label>
          <OutlinedInput
            id="parentPhoneNumber"
            placeholder="Parent Phone Number"
            type="tel"
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="maritalStatus" className="tw-text-sm tw-font-normal">
            Marital Status
          </label>
          <Select
            labelId="maritalStatus"
            id="maritalStatus"
            value={maritalStatusValue}
            onChange={handleMaritalStatus}
          >
            {maritalStatuses.map((option) => (
              <MenuItem key={option.id} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="parentAddress" className="tw-text-sm tw-font-normal">
            Parent&apos;s Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id="parentAddress"
            placeholder="Parent's Address"
            type="text"
          />
        </FormControl>
      </div>
    </div>
  );
};

export default Parental;
