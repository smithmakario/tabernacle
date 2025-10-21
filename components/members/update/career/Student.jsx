import { FormControl, OutlinedInput, TextField } from "@mui/material";
import React from "react";

const Student = () => {
  return (
    <div>
      {/* form */}
      <div className="tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        <FormControl className="tw-space-y-2">
          <label htmlFor="schoolName" className="tw-text-sm tw-font-normal">
            Name of School
          </label>
          <OutlinedInput
            id="schoolName"
            placeholder="Name of School"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="course" className="tw-text-sm tw-font-normal">
            Course of Study
          </label>
          <OutlinedInput
            id="course"
            placeholder="Course of Study"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="currentLevel" className="tw-text-sm tw-font-normal">
            Current Level
          </label>
          <OutlinedInput
            id="currentLevel"
            placeholder="Current Level"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label
            htmlFor="educationalCategory"
            className="tw-text-sm tw-font-normal"
          >
            Educational Category
          </label>
          <OutlinedInput
            id="educationalCategory"
            placeholder="Educational Category"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label
            htmlFor="foundationSchoolDate"
            className="tw-text-sm tw-font-normal"
          >
            Foundation School Start Date
          </label>
          <OutlinedInput
            id="foundationSchoolDate"
            placeholder="Foundation School Start Date"
            type="date"
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="hostelAddress" className="tw-text-sm tw-font-normal">
            Hostel Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id="hostelAddress"
            placeholder="Hostel Address"
            type="text"
          />
        </FormControl>
      </div>
    </div>
  );
};

export default Student;
