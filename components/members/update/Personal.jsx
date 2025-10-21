import React, { useEffect, useState } from "react";
import {
  OutlinedInput,
  FormControl,
  TextField,
  MenuItem,
  IconButton,
  Select,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";
import {
  // CountryDropdown,
  // RegionDropdown,
  CountryRegionData,
} from "react-country-region-selector";
// import { allCountries } from 'country-region-data';

const titles = [
  { id: 0, value: "Select Title" },
  { id: 1, value: "Mr" },
  { id: 2, value: "Mrs" },
  { id: 3, value: "Ms" },
  { id: 4, value: "Miss" },
  { id: 5, value: "Dr" },
  { id: 6, value: "Prof" },
  { id: 7, value: "Rev" },
  { id: 8, value: "Other" },
];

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

// const countries = [
//   { id: 0, value: 'Select Country' },
//   { id: 1, value: 'Afghanistan' },
//   { id: 2, value: 'Albania' },
//   { id: 3, value: 'Algeria' },
//   { id: 4, value: 'Andorra' },
//   { id: 5, value: 'Angola' },
//   { id: 6, value: 'Antigua and Barbuda' },
//   { id: 7, value: 'Argentina' },
//   { id: 8, value: 'Armenia' },
//   { id: 9, value: 'Australia' },
//   { id: 10, value: 'Austria' },
//   { id: 11, value: 'Azerbaijan' },
//   { id: 12, value: 'Bahamas' },
//   { id: 13, value: 'Bahrain' },
//   { id: 14, value: 'Bangladesh' },
//   { id: 15, value: 'Barbados' },
//   { id: 16, value: 'Belarus' },
//   { id: 17, value: 'Belgium' },
//   { id: 18, value: 'Belize' },
//   { id: 19, value: 'Benin' },
//   { id: 20, value: 'Bhutan' },
//   { id: 21, value: 'Bolivia' },
//   { id: 22, value: 'Bosnia and Herzegovina' },
//   { id: 23, value: 'Botswana' },
//   { id: 24, value: 'Brazil' },
//   { id: 25, value: 'Brunei' },
//   { id: 26, value: 'Bulgaria' },
//   { id: 27, value: 'Burkina Faso' },
//   { id: 28, value: 'Burundi' },
//   { id: 29, value: 'Cambodia' },
//   { id: 30, value: 'Cameroon' },
//   { id: 31, value: 'Canada' },
//   { id: 32, value: 'Cape Verde' },
//   { id: 33, value: 'Central African Republic' },
//   { id: 34, value: 'Chad' },
//   { id: 35, value: 'Chile' },
// ];

// const states = [
//   { id: 0, value: 'Select State' },
//   { id: 1, value: 'Alabama' },
//   { id: 2, value: 'Alaska' },
//   { id: 3, value: 'Arizona' },
//   { id: 4, value: 'Arkansas' },
//   { id: 5, value: 'California' },
//   { id: 6, value: 'Colorado' },
//   { id: 7, value: 'Connecticut' },
//   { id: 8, value: 'Delaware' },
//   { id: 9, value: 'Florida' },
//   { id: 10, value: 'Georgia' },
//   { id: 11, value: 'Hawaii' },
//   { id: 12, value: 'Idaho' },
//   { id: 13, value: 'Illinois' },
//   { id: 14, value: 'Indiana' },
//   { id: 15, value: 'Iowa' },
//   { id: 16, value: 'Kansas' },
//   { id: 17, value: 'Kentucky' },
//   { id: 18, value: 'Louisiana' },
//   { id: 19, value: 'Maine' },
//   { id: 20, value: 'Maryland' },
//   { id: 21, value: 'Massachusetts' },
//   { id: 22, value: 'Michigan' },
//   { id: 23, value: 'Minnesota' },
//   { id: 24, value: 'Mississippi' },
//   { id: 25, value: 'Missouri' },
//   { id: 26, value: 'Montana' },
//   { id: 27, value: 'Nebraska' },
//   { id: 28, value: 'Nevada' },
//   { id: 29, value: 'New Hampshire' },
//   { id: 30, value: 'New Jersey' },
//   { id: 31, value: 'New Mexico' },
//   { id: 32, value: 'New York' },
//   { id: 33, value: 'North Carolina' },
//   { id: 34, value: 'North Dakota' },
//   { id: 35, value: 'Ohio' },
//   { id: 36, value: 'Oklahoma' },
//   { id: 37, value: 'Oregon' },
//   { id: 38, value: 'Pennsylvania' },
//   { id: 39, value: 'Rhode Island' },
// ];

const Personal = () => {
  const [titleValue, setTitleValue] = useState("Select Title");
  const [maritalStatusValue, setMaritalStatusValue] = useState(
    "Select Marital Status"
  );
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState(["Select State"]);

  const [countryValue, setCountryValue] = useState("Select Country");
  const [stateValue, setStateValue] = useState("Select State");

  useEffect(() => {
    let temp = ["Select Country"];
    // CountryRegionData.forEach((country) => {
    //   temp.push(country[0]);
    // });
    for (let i = 0; i < 50; i++) {
      temp.push(CountryRegionData[i][0]);
    }
    setCountryList(temp);
  }, []);

  useEffect(() => {
    let countryName = CountryRegionData.find((country) => {
      return country[0] === countryValue;
    });
    let splitData = ["Select State"];
    if (countryName) {
      let tempStateList = countryName[2].split("|");
      let temp;
      for (let i = 0; i < tempStateList.length; i++) {
        temp = tempStateList[i].split("~")[0];
        splitData.push(temp);
      }
    }
    setStateList(splitData);
    // console.log('countryName :>> ', countryName);
    // let splitState = [];
  }, [countryValue]);

  // console.log('stateList :>> ', stateList);
  // console.log('countryList :>> ', countryList);
  // console.log('countryRegionData :>> ', CountryRegionData[10]);
  // let splitState = [];
  // if (CountryRegionData[10][2]) {
  //   splitState = CountryRegionData[10][2].split('|');
  // }
  // let splitData = [];
  // if (splitState.length > 0) {
  //   let temp;
  //   for (let i = 0; i < splitState.length; i++) {
  //     temp = splitState[i].split('~')[0];
  //     splitData.push(temp);
  //   }
  // }
  // console.log('splitState', splitState);
  // console.log('splitData', splitData);
  const handleTitle = (event) => {
    setTitleValue(event.target.value);
  };
  const handleMaritalStatus = (event) => {
    setMaritalStatusValue(event.target.value);
  };

  const handleCountry = (event) => {
    setCountryValue(event.target.value);
  };
  const handleState = (event) => {
    setStateValue(event.target.value);
  };
  // console.log(allCountries);

  return (
    <div>
      {/* form */}
      <div className="tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        <FormControl className="tw-space-y-2">
          <label htmlFor="title" className="tw-text-sm tw-font-normal">
            Title
          </label>
          <Select
            labelId="title"
            id="title"
            value={titleValue}
            onChange={handleTitle}
          >
            {titles.map((option) => (
              <MenuItem key={option.id} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="firstName" className="tw-text-sm tw-font-normal">
            First Name
          </label>
          <OutlinedInput id="firstName" placeholder="First Name" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="lastName" className="tw-text-sm tw-font-normal">
            Last Name
          </label>
          <OutlinedInput id="lastName" placeholder="Last Name" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="otherNames" className="tw-text-sm tw-font-normal">
            Other Names
          </label>
          <OutlinedInput
            id="otherNames"
            placeholder="Other Names"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="emailAddress" className="tw-text-sm tw-font-normal">
            Email Address
          </label>
          <OutlinedInput
            id="emailAddress"
            type="email"
            placeholder="Email Address"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="dateBirth" className="tw-text-sm tw-font-normal">
            Date of Birth
          </label>
          <OutlinedInput
            id="dateBirth"
            placeholder="Date of Birth"
            type="date"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="phoneNumber" className="tw-text-sm tw-font-normal">
            Phone Number
          </label>
          <OutlinedInput
            id="phoneNumber"
            placeholder="Phone Number"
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
        {countryList.length !== 0 && (
          <FormControl className="tw-space-y-2">
            <label htmlFor="country" className="tw-text-sm tw-font-normal">
              Country
            </label>

            <Select
              labelId="country"
              id="country"
              value={countryValue}
              onChange={handleCountry}
            >
              {countryList.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
        <FormControl className="tw-space-y-2">
          <label htmlFor="state" className="tw-text-sm tw-font-normal">
            State
          </label>
          <Select
            labelId="state"
            id="state"
            disabled={stateList.length === 1}
            value={stateValue}
            onChange={handleState}
          >
            {stateList.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="city" className="tw-text-sm tw-font-normal">
            City
          </label>
          <OutlinedInput id="city" placeholder="City" type="text" />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="postalCode" className="tw-text-sm tw-font-normal">
            Postal Code
          </label>
          <OutlinedInput
            id="postalCode"
            placeholder="Postal Code"
            type="text"
          />
        </FormControl>
        <FormControl className="tw-space-y-2">
          <label htmlFor="address" className="tw-text-sm tw-font-normal">
            Address
          </label>
          <TextField
            multiline
            //   rows={4}
            id="address"
            placeholder="Address"
            type="text"
          />
        </FormControl>
        <div className="tw-flex tw-items-center tw-space-x-2 tw-pt-4">
          <IconButton
            // color='primary'
            aria-label="upload picture"
            component="label"
          >
            <input hidden accept="image/*" type="file" />
            <AddCircleIcon className="tw-text-3xl tw-text-gray-300 md:tw-text-5xl" />
          </IconButton>
          <span>Upload Picture</span>
        </div>
      </div>
    </div>
  );
};

export default Personal;
