import React from "react";
import DashboardLayout from "../../../components/layouts/dashboard";
import { HiOutlineUserCircle } from "react-icons/hi";
import { AiOutlineCalendar } from "react-icons/ai";
import { IconButton, Typography } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { withAuth } from "../../../shared/hoc/withAuth";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const barOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: true,
      text: "Chart.js Bar Chart",
    },
  },
};
export const pieOptions = {
  responsive: true,
  // maintainAspectRatio: true,
  plugins: {
    legend: {
      position: "top",
      align: "center",
    },
    // title: {
    //   display: true,
    //   text: 'Chart.js Bar Chart',
    // },
  },
};

const barLabels = ["Lagos", "Ile-Ife", "Ibadan", "Abuja", "Kano"];
const pieLabels = ["Lagos", "Ile-Ife", "Ibadan", "Abuja"];
export const barData = {
  labels: barLabels,
  datasets: [
    {
      label: "Members",
      data: [12, 19, 3, 5, 7],
      backgroundColor: ["green", "blue", "purple", "gold", "orange"],
    },
  ],
};
export const pieData = {
  labels: pieLabels,
  datasets: [
    {
      label: "Stewards",
      data: [12, 15, 8, 5],
      backgroundColor: ["green", "blue", "purple", "gold", "orange"],
      borderColor: "white",
      borderWidth: 8,
      hoverOffset: 10,
    },
  ],
};

const Dashboard = () => {
  return (
    <DashboardLayout>
      {/* page title */}
      <div className="-tw-mt-12 tw-py-5 md:tw-py-4">
        <span className=" tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl">
          Dashboard
        </span>
      </div>
      {/* content */}
      <div className=" dashboardInfo tw-pt-5 tw-pb-2 lg:tw-pt-0">
        <div className="tw-grid tw-grid-cols-2 tw-gap-x-4 tw-gap-y-4 md:tw-grid-cols-4">
          {/* card 1 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">
                Total Members
              </span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              240
            </Typography>
          </div>
          {/* card 2 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">New Members</span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              40
            </Typography>
          </div>
          {/* card 3 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Stewards</span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              70
            </Typography>
          </div>
          {/* card 4 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Incoming</span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              40
            </Typography>
          </div>
          {/* card 5 */}
          <div className="tw-col-span-2 tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">
                Upcoming Events
              </span>
            </div>
            <div className=" tw-space-y-4">
              <div className=" tw-flex tw-items-center tw-justify-between tw-rounded-md tw-bg-gray-100 tw-py-2 tw-px-3">
                {/* circle and name */}
                <div className="tw-flex tw-items-center tw-space-x-2">
                  <div className="tw-rounded-full tw-bg-gray-400 tw-p-5 "></div>
                  <div>
                    <Typography
                      variant="body1"
                      className="tw-text-sm tw-font-semibold"
                    >
                      Finest Worship
                    </Typography>
                    <Typography variant="body1" className="tw-text-xs">
                      Ile-ife
                    </Typography>
                  </div>
                </div>
                {/* date */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold"
                >
                  16th February, 2022
                </Typography>
                {/* status */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold tw-text-green-600"
                >
                  Ongoing
                </Typography>
                <IconButton aria-label="show-details" size="small">
                  <NavigateNextIcon fontSize="inherit" />
                </IconButton>
              </div>
              <div className=" tw-flex tw-items-center tw-justify-between tw-rounded-md tw-bg-gray-100 tw-py-2 tw-px-3">
                {/* circle and name */}
                <div className="tw-flex tw-items-center tw-space-x-2">
                  <div className="tw-rounded-full tw-bg-gray-400 tw-p-5 "></div>
                  <div>
                    <Typography
                      variant="body1"
                      className="tw-text-sm tw-font-semibold"
                    >
                      Unusual Praise
                    </Typography>
                    <Typography variant="body1" className="tw-text-xs">
                      Lagos
                    </Typography>
                  </div>
                </div>
                {/* date */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold"
                >
                  23rd March, 2022
                </Typography>
                {/* status */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold tw-text-gray-500"
                >
                  Upcoming
                </Typography>
                <IconButton aria-label="show-details" size="small">
                  <NavigateNextIcon fontSize="inherit" />
                </IconButton>
              </div>
              <div className=" tw-flex tw-items-center tw-justify-between tw-rounded-md tw-bg-gray-100 tw-py-2 tw-px-3">
                {/* circle and name */}
                <div className="tw-flex tw-items-center tw-space-x-2">
                  <div className="tw-rounded-full tw-bg-gray-400 tw-p-5 "></div>
                  <div>
                    <Typography
                      variant="body1"
                      className="tw-text-sm tw-font-semibold"
                    >
                      Great Grace Conf..
                    </Typography>
                    <Typography variant="body1" className="tw-text-xs">
                      Ile-ife
                    </Typography>
                  </div>
                </div>
                {/* date */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold"
                >
                  10th June, 2022
                </Typography>
                {/* status */}
                <Typography
                  variant="body1"
                  className="tw-text-sm tw-font-semibold tw-text-gray-500"
                >
                  Upcoming
                </Typography>
                <IconButton aria-label="show-details" size="small">
                  <NavigateNextIcon fontSize="inherit" />
                </IconButton>
              </div>
            </div>
          </div>
          {/* card 6 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Postings</span>
            </div>
          </div>
          {/* card 7 */}
          <div className="tw-h-[15rem] tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md md:tw-h-full">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Transfers</span>
            </div>
          </div>
          {/* card 8 */}
          <div className="tw-col-span-2 tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">
                Stewards to Members Pie Chart
              </span>
            </div>
            {/* pie chart */}
            <div className="tw-flex tw-justify-center">
              <div className=" tw-relative tw-w-2/3">
                <Pie data={pieData} options={pieOptions} />
              </div>
            </div>
          </div>
          {/* card 9 */}
          <div className="tw-col-span-2 tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">
                Members per Service Chart
              </span>
            </div>
            {/* bar chart */}
            <div>
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default withAuth(Dashboard);

/**
 * <div className=''>
          <div className='col-md-3'>
            <Card>
              <DashMembers title='Total Members' date='' num='240' />
            </Card>
          </div>
          <div className='col-md-3'>
            <Card>
              <DashMembers title='New Members' date='20 MAY 2022' num='40' />
            </Card>
          </div>
          <div className='col-md-3'>
            <Card>
              <DashMembers title='Stewards' date='' num='70' />
            </Card>
          </div>
          <div className='col-md-3'>
            <Card>
              <DashMembers title='Incoming' date='' num='40' />
            </Card>
          </div>
        </div>
        <div className='row dashRow2'>
          <div className='col-md-6'>
            <Card>
              <DashEvents title='Upcoming Events'></DashEvents>
            </Card>
          </div>
          <div className='col-md-3'>
            <Card>
              <DashEvents title='Postings'></DashEvents>
            </Card>
          </div>
          <div className='col-md-3'>
            <Card>
              <DashEvents title='Transfers'></DashEvents>
            </Card>
          </div>
        </div>
        <div className='row dashRow3'>
          <div className='col-md-6'>
            <Card>
              <div className='chart'>
                <h4 className='dashMembersLabel'>
                  Stewards to Members Piechart
                </h4>
              </div>
            </Card>
          </div>
          <div className='col-md-6'>
            <Card>
              <div className='chart'>
                <h4 className='dashMembersLabel'>Members per Service Chart</h4>
              </div>
            </Card>
          </div>
        </div>
 */
