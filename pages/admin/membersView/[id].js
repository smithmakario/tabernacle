import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
} from "@mui/material";
import DashboardLayout from "../../../components/layouts/dashboard";
import { BiUser } from "react-icons/bi";
import { useMembers } from "../../../shared/domain/application/members";
import toast from "react-hot-toast";

const MemberView = () => {
  const router = useRouter();
  const { id } = router.query;
  const { fetchMember, loading } = useMembers();
  const [member, setMember] = useState(null);

  useEffect(() => {
    if (id) {
      loadMember();
    }
  }, [id]);

  const loadMember = async () => {
    try {
      const memberData = await fetchMember(id);
      setMember(memberData);
    } catch (error) {
      console.error("Error loading member:", error);
      toast.error("Failed to load member details");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="tw-flex tw-justify-center tw-py-8">
          <Typography>Loading member details...</Typography>
        </div>
      </DashboardLayout>
    );
  }

  if (!member) {
    return (
      <DashboardLayout>
        <div className="tw-flex tw-justify-center tw-py-8">
          <Typography>Member not found</Typography>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* page title */}
      <div className="-tw-mt-12 tw-py-5 md:tw-py-4">
        <span className="tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl">
          Member Details
        </span>
      </div>

      {/* page content */}
      <div className="dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0">
        {/* section title */}
        <div className="tw-py-3">
          <div className="tw-flex tw-justify-between">
            <div className="tw-flex tw-flex-grow tw-space-x-2">
              <BiUser />
              <Typography variant="body2" className="tw-text-xs tw-font-normal">
                {member.first_name} {member.last_name}
              </Typography>
            </div>
            <div className="tw-flex tw-space-x-2">
              <Button
                variant="contained"
                size="small"
                className="tw-rounded-full tw-bg-green-600 tw-px-4 tw-text-xs tw-font-light tw-uppercase hover:tw-bg-green-700"
                onClick={() => router.push(`/admin/members/${id}`)}
              >
                Edit Member
              </Button>
              <Button
                variant="outlined"
                size="small"
                className="tw-rounded-full tw-px-4 tw-text-xs tw-font-light tw-uppercase"
                onClick={() => router.push("/admin/membersList")}
              >
                Back to List
              </Button>
            </div>
          </div>
        </div>

        {/* Member Details */}
        <Grid container spacing={3}>
          {/* Personal Information */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Personal Information
                </Typography>
                <Divider className="tw-mb-3" />
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Full Name
                    </Typography>
                    <Typography variant="body1">
                      {member.title && `${member.title} `}
                      {member.first_name} {member.last_name}
                      {member.other_names && ` ${member.other_names}`}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Email
                    </Typography>
                    <Typography variant="body1">{member.email}</Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Phone Number
                    </Typography>
                    <Typography variant="body1">
                      {member.phone_number || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Date of Birth
                    </Typography>
                    <Typography variant="body1">
                      {member.date_of_birth || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Marital Status
                    </Typography>
                    <Typography variant="body1">
                      {member.marital_status || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Career Discipline
                    </Typography>
                    <Chip 
                      label={member.career_discipline || "N/A"} 
                      size="small" 
                      color="primary" 
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Address Information */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Address Information
                </Typography>
                <Divider className="tw-mb-3" />
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Country
                    </Typography>
                    <Typography variant="body1">
                      {member.country || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      State
                    </Typography>
                    <Typography variant="body1">
                      {member.state || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      City
                    </Typography>
                    <Typography variant="body1">
                      {member.city || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Postal Code
                    </Typography>
                    <Typography variant="body1">
                      {member.zip_code || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Address
                    </Typography>
                    <Typography variant="body1">
                      {member.address || "N/A"}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Ministry Information */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Ministry Information
                </Typography>
                <Divider className="tw-mb-3" />
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Ministry
                    </Typography>
                    <Typography variant="body1">
                      {member.ministry || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Extension
                    </Typography>
                    <Typography variant="body1">
                      {member.current_extension || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Department Unit
                    </Typography>
                    <Typography variant="body1">
                      {member.department_unit || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Assigned Role
                    </Typography>
                    <Typography variant="body1">
                      {member.assign_role || "N/A"}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Born Again
                    </Typography>
                    <Chip 
                      label={member.born_again ? "Yes" : "No"} 
                      size="small" 
                      color={member.born_again ? "success" : "default"} 
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <Typography variant="subtitle2" color="textSecondary">
                      Spirit Filled
                    </Typography>
                    <Chip 
                      label={member.spirit_filled ? "Yes" : "No"} 
                      size="small" 
                      color={member.spirit_filled ? "success" : "default"} 
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Career Information */}
          {member.career_discipline && (
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Career Information
                  </Typography>
                  <Divider className="tw-mb-3" />
                  
                  {member.career_discipline === "professional" && (
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Occupation
                        </Typography>
                        <Typography variant="body1">
                          {member.occupation || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Employer
                        </Typography>
                        <Typography variant="body1">
                          {member.employer || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Position
                        </Typography>
                        <Typography variant="body1">
                          {member.position || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Office Address
                        </Typography>
                        <Typography variant="body1">
                          {member.office_address || "N/A"}
                        </Typography>
                      </Grid>
                    </Grid>
                  )}

                  {member.career_discipline === "entrepreneur" && (
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Business Name
                        </Typography>
                        <Typography variant="body1">
                          {member.business_name || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Nature of Business
                        </Typography>
                        <Typography variant="body1">
                          {member.nature_of_business || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Business Address
                        </Typography>
                        <Typography variant="body1">
                          {member.business_address || "N/A"}
                        </Typography>
                      </Grid>
                    </Grid>
                  )}

                  {member.career_discipline === "nysc" && (
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          State of Deployment
                        </Typography>
                        <Typography variant="body1">
                          {member.state_of_deployment || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          Local Government
                        </Typography>
                        <Typography variant="body1">
                          {member.local_government || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="subtitle2" color="textSecondary">
                          PPA
                        </Typography>
                        <Typography variant="body1">
                          {member.ppa || "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="subtitle2" color="textSecondary">
                          PPA Address
                        </Typography>
                        <Typography variant="body1">
                          {member.ppa_address || "N/A"}
                        </Typography>
                      </Grid>
                    </Grid>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </div>
    </DashboardLayout>
  );
};

export default MemberView;
