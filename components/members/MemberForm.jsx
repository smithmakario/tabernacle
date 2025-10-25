import React, { useState, useEffect } from "react";
import {
  OutlinedInput,
  FormControl,
  TextField,
  MenuItem,
  IconButton,
  Select,
  Button,
  Box,
  Typography,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { CountryRegionData } from "react-country-region-selector";
import { useMembers } from "../../shared/domain/application/members";
import toast from "react-hot-toast";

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

const careerDisciplines = [
  { id: 0, value: "Select Career Discipline" },
  { id: 1, value: "student" },
  { id: 2, value: "professional" },
  { id: 3, value: "nysc" },
  { id: 4, value: "entrepreneur" },
];

const MemberForm = ({ memberId, onSuccess, onCancel }) => {
  const { addMember, editMember, fetchMember, loading } = useMembers();
  const [formData, setFormData] = useState({
    // Personal Information
    title: "",
    first_name: "",
    last_name: "",
    other_names: "",
    email: "",
    date_of_birth: "",
    phone_number: "",
    marital_status: "",
    country: "",
    state: "",
    city: "",
    zip_code: "",
    address: "",
    profile_picture: "",
    
    // Career/Discipline Information
    career_discipline: "",
    
    // Professional fields
    occupation: "",
    employer: "",
    office_address: "",
    position: "",
    
    // NYSC fields
    state_of_deployment: "",
    local_government: "",
    ppa_address: "",
    ppa: "",
    
    // Entrepreneur fields
    business_name: "",
    nature_of_business: "",
    business_address: "",
    
    // Parental Information
    father_name: "",
    mother_name: "",
    father_occupation: "",
    parent_email: "",
    parent_phone_number: "",
    parent_marital_status: "",
    
    // Ministry/Department/Role Information
    ministry: "",
    current_extension: "",
    department_unit: "",
    born_again: false,
    spirit_filled: false,
    membership_status: "",
    assign_role: "",
  });

  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState(["Select State"]);
  const [countryValue, setCountryValue] = useState("Select Country");
  const [stateValue, setStateValue] = useState("Select State");

  useEffect(() => {
    // Load countries
    let temp = ["Select Country"];
    for (let i = 0; i < 50; i++) {
      temp.push(CountryRegionData[i][0]);
    }
    setCountryList(temp);

    // Load member data if editing
    if (memberId) {
      loadMemberData();
    }
  }, [memberId]);

  useEffect(() => {
    // Update states when country changes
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

  const loadMemberData = async () => {
    try {
      const member = await fetchMember(memberId);
      if (member) {
        setFormData(member);
        setCountryValue(member.country || "Select Country");
        setStateValue(member.state || "Select State");
      }
    } catch (error) {
      console.error("Error loading member data:", error);
      toast.error("Failed to load member data");
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCountryChange = (event) => {
    const value = event.target.value;
    setCountryValue(value);
    handleInputChange("country", value);
  };

  const handleStateChange = (event) => {
    const value = event.target.value;
    setStateValue(value);
    handleInputChange("state", value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Clean up form data
      const cleanedData = { ...formData };
      
      // Remove empty strings and convert to null for optional fields
      Object.keys(cleanedData).forEach(key => {
        if (cleanedData[key] === "" || cleanedData[key] === "Select Title" || 
            cleanedData[key] === "Select Marital Status" || 
            cleanedData[key] === "Select Career Discipline" ||
            cleanedData[key] === "Select Country" ||
            cleanedData[key] === "Select State") {
          cleanedData[key] = null;
        }
      });

      if (memberId) {
        await editMember(memberId, cleanedData);
      } else {
        await addMember(cleanedData);
      }
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Error saving member:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="tw-grid tw-grid-cols-1 tw-gap-4 tw-py-6 sm:tw-grid-cols-2 md:tw-grid-cols-3">
        {/* Personal Information */}
        <FormControl className="tw-space-y-2">
          <label htmlFor="title" className="tw-text-sm tw-font-normal">
            Title
          </label>
          <Select
            labelId="title"
            id="title"
            value={formData.title || "Select Title"}
            onChange={(e) => handleInputChange("title", e.target.value)}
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
            First Name *
          </label>
          <OutlinedInput 
            id="firstName" 
            placeholder="First Name" 
            type="text"
            value={formData.first_name}
            onChange={(e) => handleInputChange("first_name", e.target.value)}
            required
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="lastName" className="tw-text-sm tw-font-normal">
            Last Name *
          </label>
          <OutlinedInput 
            id="lastName" 
            placeholder="Last Name" 
            type="text"
            value={formData.last_name}
            onChange={(e) => handleInputChange("last_name", e.target.value)}
            required
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="otherNames" className="tw-text-sm tw-font-normal">
            Other Names
          </label>
          <OutlinedInput
            id="otherNames"
            placeholder="Other Names"
            type="text"
            value={formData.other_names}
            onChange={(e) => handleInputChange("other_names", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="emailAddress" className="tw-text-sm tw-font-normal">
            Email Address *
          </label>
          <OutlinedInput
            id="emailAddress"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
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
            value={formData.date_of_birth}
            onChange={(e) => handleInputChange("date_of_birth", e.target.value)}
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
            value={formData.phone_number}
            onChange={(e) => handleInputChange("phone_number", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="maritalStatus" className="tw-text-sm tw-font-normal">
            Marital Status
          </label>
          <Select
            labelId="maritalStatus"
            id="maritalStatus"
            value={formData.marital_status || "Select Marital Status"}
            onChange={(e) => handleInputChange("marital_status", e.target.value)}
          >
            {maritalStatuses.map((option) => (
              <MenuItem key={option.id} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="careerDiscipline" className="tw-text-sm tw-font-normal">
            Career Discipline
          </label>
          <Select
            labelId="careerDiscipline"
            id="careerDiscipline"
            value={formData.career_discipline || "Select Career Discipline"}
            onChange={(e) => handleInputChange("career_discipline", e.target.value)}
          >
            {careerDisciplines.map((option) => (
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
              onChange={handleCountryChange}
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
            onChange={handleStateChange}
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
          <OutlinedInput 
            id="city" 
            placeholder="City" 
            type="text"
            value={formData.city}
            onChange={(e) => handleInputChange("city", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="postalCode" className="tw-text-sm tw-font-normal">
            Postal Code
          </label>
          <OutlinedInput
            id="postalCode"
            placeholder="Postal Code"
            type="text"
            value={formData.zip_code}
            onChange={(e) => handleInputChange("zip_code", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="address" className="tw-text-sm tw-font-normal">
            Address
          </label>
          <TextField
            multiline
            rows={3}
            id="address"
            placeholder="Address"
            type="text"
            value={formData.address}
            onChange={(e) => handleInputChange("address", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="ministry" className="tw-text-sm tw-font-normal">
            Ministry
          </label>
          <OutlinedInput
            id="ministry"
            placeholder="Ministry"
            type="text"
            value={formData.ministry}
            onChange={(e) => handleInputChange("ministry", e.target.value)}
          />
        </FormControl>

        <FormControl className="tw-space-y-2">
          <label htmlFor="extension" className="tw-text-sm tw-font-normal">
            Extension
          </label>
          <OutlinedInput
            id="extension"
            placeholder="Extension"
            type="text"
            value={formData.current_extension}
            onChange={(e) => handleInputChange("current_extension", e.target.value)}
          />
        </FormControl>

        <div className="tw-flex tw-items-center tw-space-x-2 tw-pt-4">
          <IconButton
            aria-label="upload picture"
            component="label"
          >
            <input hidden accept="image/*" type="file" />
            <AddCircleIcon className="tw-text-3xl tw-text-gray-300 md:tw-text-5xl" />
          </IconButton>
          <span>Upload Picture</span>
        </div>
      </div>

      {/* Form Actions */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          pt: 2,
          justifyContent: "center",
          gap: 2,
        }}
      >
        {onCancel && (
          <Button
            variant="outlined"
            onClick={onCancel}
            className="tw-rounded-full tw-px-4 tw-capitalize"
            disabled={loading}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="contained"
          className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-capitalize hover:tw-bg-green-700"
          disabled={loading}
        >
          {loading ? "Saving..." : memberId ? "Update Member" : "Create Member"}
        </Button>
      </Box>
    </form>
  );
};

export default MemberForm;