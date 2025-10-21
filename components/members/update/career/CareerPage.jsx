import {
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import React, { useState } from "react";
import Enterprenuer from "./Enterprenuer";
import Professional from "./Professional";
import Student from "./Student";
import YouthService from "./YouthService";

const CareerPage = () => {
  const [radioValue, setRadioValue] = useState("student");

  const handleRadio = (event) => {
    setRadioValue(event.target.value);
  };

  const controlProps = (item) => ({
    checked: radioValue === item,
    onChange: handleRadio,
    value: item,
    name: "color-radio-button-demo",
    inputProps: { "aria-label": item },
  });

  return (
    <div className="tw-space-y-6">
      <FormControl className="tw-w-full">
        {/* <FormLabel id='careerList' className='tw-pb-4 tw-text-gray-400'>
          Select A Discipline
        </FormLabel> */}
        <RadioGroup
          row
          aria-labelledby="careerList"
          name="careerList"
          className="tw-mt-5"
          value={radioValue}
          onChange={handleRadio}
        >
          <FormControlLabel
            value="student"
            control={
              <Radio
                {...controlProps("student")}
                sx={{
                  color: "rgba(51, 51, 51, 1)",
                  "&.Mui-checked": {
                    color: "rgba(51, 51, 51, 1)",
                  },
                }}
              />
            }
            label="Student"
            className="tw-flex-grow"
          />
          <FormControlLabel
            value="professional"
            control={
              <Radio
                {...controlProps("professional")}
                sx={{
                  color: "rgba(51, 51, 51, 1)",
                  "&.Mui-checked": {
                    color: "rgba(51, 51, 51, 1)",
                  },
                }}
              />
            }
            label="Professional"
            className="tw-flex-grow"
          />
          <FormControlLabel
            value="nysc"
            control={
              <Radio
                {...controlProps("nysc")}
                sx={{
                  color: "rgba(51, 51, 51, 1)",
                  "&.Mui-checked": {
                    color: "rgba(51, 51, 51, 1)",
                  },
                }}
              />
            }
            label="NYSC"
            className="tw-flex-grow"
          />
          <FormControlLabel
            value="enterprenuer"
            control={
              <Radio
                {...controlProps("enterprenuer")}
                sx={{
                  color: "rgba(51, 51, 51, 1)",
                  "&.Mui-checked": {
                    color: "rgba(51, 51, 51, 1)",
                  },
                }}
              />
            }
            label="Enterprenuer"
            className="tw-flex-grow"
          />
        </RadioGroup>
      </FormControl>
      {radioValue === "student" && <Student />}
      {radioValue === "professional" && <Professional />}
      {radioValue === "nysc" && <YouthService />}
      {radioValue === "enterprenuer" && <Enterprenuer />}
    </div>
  );
};

export default CareerPage;
