import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import {
  OutlinedInput,
  FormControl,
  TextField,
  MenuItem,
  Select,
} from "@mui/material";
import { CountryRegionData } from "react-country-region-selector";
import MembersViewLayout from "../../../components/layouts/members";
import admin from "../../../public/images/admin.png";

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

const Settings = () => {
  const router = useRouter();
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
  }, [countryValue]);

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

  return (
    <MembersViewLayout>
      <div className="lg:tw-px-5">
        {/* page title */}
        <div className="-tw-mt-32 tw-py-5 md:tw-py-4">
          <div className="tw-flex tw-flex-row tw-items-end">
            <div className="tw-relative tw-h-[8rem] tw-w-[8rem] tw-overflow-hidden tw-rounded-full tw-outline-dashed tw-outline-1 tw-outline-offset-4 tw-outline-green-500">
              <Image
                layout="fill"
                src={admin}
                alt="admin face"
                placeholder="blur"
                priority={true}
              />
            </div>
            <div className="tw-flex tw-flex-col tw-pl-3">
              <span className="tw-pt-1 tw-text-lg tw-font-bold tw-text-[#20A766]">
                John Doe
              </span>
              <span className="tw-text-xs tw-font-thin">Steward</span>
            </div>
          </div>
        </div>

        {/* page content */}
        <div className="dashboardInfo dashboardWidth tw-flex tw-max-h-fit tw-flex-row tw-justify-between tw-pt-5 tw-pb-2 lg:tw-pt-0">
          {/* section */}
          <div className="tw-relative tw-mb-5 tw-hidden tw-h-[65vh] tw-w-[14rem] tw-flex-col tw-rounded-lg tw-bg-white tw-px-0 tw-py-4 tw-shadow-lg lg:tw-flex lg:tw-h-[66vh]">
            <div className="tw-mt-5 tw-flex tw-flex-col tw-space-y-1.5 tw-pt-1 tw-text-gray-500">
              <Link passHref href="/admin/membersView">
                <a
                  className={`${
                    router.asPath == "/admin/membersView"
                      ? "tw-bg-emerald-100 tw-text-green-600"
                      : ""
                  }  tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300  tw-ease-in-out hover:tw-text-green-500`}
                >
                  <div className="tw-flex tw-items-center tw-space-x-4 ">
                    <span className="tw-font-semibold">General Settings</span>
                  </div>
                </a>
              </Link>
              <Link passHref href="/admin/membersView">
                <a
                  className={`${
                    router.asPath == "/admin/membersView"
                      ? "tw-bg-emerald-100 tw-text-green-600"
                      : ""
                  }  tw-py-2 tw-px-4 tw-text-sm tw-no-underline tw-transition-all tw-duration-300  tw-ease-in-out hover:tw-text-green-500`}
                >
                  <div className="tw-flex tw-items-center tw-space-x-4 ">
                    <span className="tw-font-semibold">Profile</span>
                  </div>
                </a>
              </Link>
            </div>
          </div>
          <div className="dashboardInfo membersHomeWidth tw-h-[65vh] tw-max-h-fit tw-rounded-md tw-bg-white tw-pt-5 tw-pb-2 lg:tw-h-[66vh] lg:tw-pt-0">
            <div className="tw-h-full tw-w-full tw-py-4 tw-px-6">
              <p className="tw-text-sm tw-font-medium">Activities</p>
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
                  <label
                    htmlFor="firstName"
                    className="tw-text-sm tw-font-normal"
                  >
                    First Name
                  </label>
                  <OutlinedInput
                    id="firstName"
                    placeholder="First Name"
                    type="text"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="lastName"
                    className="tw-text-sm tw-font-normal"
                  >
                    Last Name
                  </label>
                  <OutlinedInput
                    id="lastName"
                    placeholder="Last Name"
                    type="text"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="otherNames"
                    className="tw-text-sm tw-font-normal"
                  >
                    Other Names
                  </label>
                  <OutlinedInput
                    id="otherNames"
                    placeholder="Other Names"
                    type="text"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="emailAddress"
                    className="tw-text-sm tw-font-normal"
                  >
                    Email Address
                  </label>
                  <OutlinedInput
                    id="emailAddress"
                    type="email"
                    placeholder="Email Address"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="dateBirth"
                    className="tw-text-sm tw-font-normal"
                  >
                    Date of Birth
                  </label>
                  <OutlinedInput
                    id="dateBirth"
                    placeholder="Date of Birth"
                    type="date"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="phoneNumber"
                    className="tw-text-sm tw-font-normal"
                  >
                    Phone Number
                  </label>
                  <OutlinedInput
                    id="phoneNumber"
                    placeholder="Phone Number"
                    type="tel"
                  />
                </FormControl>

                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="maritalStatus"
                    className="tw-text-sm tw-font-normal"
                  >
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
                    <label
                      htmlFor="country"
                      className="tw-text-sm tw-font-normal"
                    >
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
                  <label
                    htmlFor="postalCode"
                    className="tw-text-sm tw-font-normal"
                  >
                    Postal Code
                  </label>
                  <OutlinedInput
                    id="postalCode"
                    placeholder="Postal Code"
                    type="text"
                  />
                </FormControl>
                <FormControl className="tw-space-y-2">
                  <label
                    htmlFor="address"
                    className="tw-text-sm tw-font-normal"
                  >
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
              </div>
              <div className="tw-h-2"></div>
            </div>
          </div>
        </div>
      </div>
    </MembersViewLayout>
  );
};

export default Settings;
