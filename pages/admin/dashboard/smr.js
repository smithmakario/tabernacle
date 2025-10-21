import React, { useState } from 'react';
import { Typography, IconButton } from '@mui/material';
import { HiOutlineUserCircle } from 'react-icons/hi';
import { AiOutlineCalendar } from 'react-icons/ai';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import DashboardLayout from '../../../components/layouts/dashboard';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Chart options
export const barOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: true,
      text: "Members per Service",
    },
  },
};

export const pieOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      align: "center",
    },
  },
};

const SMRDashboard = () => {
  // Mock data for SMR dashboard
  const [dashboardData] = useState({
    totalMembers: 1247,
    guestNewMembers: 89,
    stewards: 156,
    transfers: 23,
    postings: 45,
  });

  // Chart data
  const barLabels = ["Sunday Service", "Tuesday Bible Study", "Thursday Prayer", "Saturday Youth"];
  const pieLabels = ["Stewards", "Members"];
  
  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: "Members",
        data: [850, 320, 180, 250],
        backgroundColor: ["green", "blue", "purple", "orange"],
      },
    ],
  };

  const pieData = {
    labels: pieLabels,
    datasets: [
      {
        label: "Count",
        data: [156, 1091],
        backgroundColor: ["green", "blue"],
        borderColor: "white",
        borderWidth: 8,
        hoverOffset: 10,
      },
    ],
  };

  const events = [
    {
      id: 1,
      title: 'Thanksgiving Service',
      location: 'Main Auditorium',
      date: '16th February, 2024',
      status: 'Ongoing',
      requests: 12
    },
    {
      id: 2,
      title: 'Baby Dedication',
      location: 'Main Auditorium',
      date: '10th June, 2024',
      status: 'Upcoming',
      requests: 1
    },
    {
      id: 3,
      title: 'Wedding Ceremony',
      location: 'Main Auditorium',
      date: '25th March, 2024',
      status: 'Upcoming',
      requests: 1
    },
    {
      id: 4,
      title: 'House Dedication',
      location: 'Pastor Samuel\'s Residence',
      date: '30th April, 2024',
      status: 'Upcoming',
      requests: 1
    }
  ];

  return (
    <DashboardLayout>
      {/* page title */}
      <div className="-tw-mt-12 tw-py-5 md:tw-py-4">
        <span className=" tw-pl-10 tw-text-2xl tw-font-bold tw-tracking-wider tw-text-white lg:tw-pl-5 lg:tw-text-3xl">
          SMR Dashboard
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
              {dashboardData.totalMembers}
            </Typography>
          </div>
          {/* card 2 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Guest / New Members</span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              {dashboardData.guestNewMembers}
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
              {dashboardData.stewards}
            </Typography>
          </div>
          {/* card 4 */}
          <div className="tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <HiOutlineUserCircle className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">Transfers</span>
            </div>
            <Typography variant="body1" className="tw-font-bold">
              {dashboardData.transfers}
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
                Events and Event Requests
              </span>
            </div>
            <div className=" tw-space-y-4">
              {events.map((event) => (
                <div key={event.id} className=" tw-flex tw-items-center tw-justify-between tw-rounded-md tw-bg-gray-100 tw-py-2 tw-px-3">
                  {/* circle and name */}
                  <div className="tw-flex tw-items-center tw-space-x-2">
                    <div className="tw-rounded-full tw-bg-gray-400 tw-p-5 "></div>
                    <div>
                      <Typography
                        variant="body1"
                        className="tw-text-sm tw-font-semibold"
                      >
                        {event.title}
                      </Typography>
                      <Typography variant="body1" className="tw-text-xs">
                        {event.location}
                      </Typography>
                      <Typography variant="body1" className="tw-text-xs tw-text-blue-600">
                        {event.requests} Request{event.requests !== 1 ? 's' : ''}
                      </Typography>
                    </div>
                  </div>
                  {/* date */}
                  <Typography
                    variant="body1"
                    className="tw-text-sm tw-font-semibold"
                  >
                    {event.date}
                  </Typography>
                  {/* status */}
                  <Typography
                    variant="body1"
                    className={`tw-text-sm tw-font-semibold ${
                      event.status === 'Ongoing' ? 'tw-text-green-600' : 'tw-text-gray-500'
                    }`}
                  >
                    {event.status}
                  </Typography>
                  <IconButton aria-label="show-details" size="small">
                    <NavigateNextIcon fontSize="inherit" />
                  </IconButton>
                </div>
              ))}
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
            <Typography variant="body1" className="tw-font-bold">
              {dashboardData.postings}
            </Typography>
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
            <Typography variant="body1" className="tw-font-bold">
              {dashboardData.transfers}
            </Typography>
          </div>
          {/* card 8 */}
          <div className="tw-col-span-2 tw-space-y-4 tw-rounded-lg tw-bg-white tw-p-3 tw-shadow-md">
            {/* icon & title */}
            <div className="tw-flex tw-items-center tw-space-x-2">
              <div className="tw-rounded-md tw-bg-green-200 tw-px-1 tw-pt-1 ">
                <AiOutlineCalendar className="tw-text-xl tw-text-green-600" />
              </div>
              <span className=" tw-text-sm tw-font-semibold">
                Stewards vs Members Pie Chart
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

export default SMRDashboard;
