// services/calendarific.js
const axios = require("axios");

const API_KEY = process.env.CALENDARIFIC_API_KEY;

async function fetchHolidays(year = new Date().getFullYear()) {
  try {
    const response = await axios.get(
      "https://calendarific.com/api/v2/holidays",
      {
        params: {
          api_key: API_KEY,
          country: "IN",
          year,
        },
      }
    );

    const allHolidays = response.data.response.holidays;
    return allHolidays;
  } catch (error) {
    console.error("Error fetching holidays:", error.message);
    return [];
  }
}

module.exports = { fetchHolidays };

// // services/calendarific.js
// const axios = require("axios");

// const API_KEY = process.env.CALENDARIFIC_API_KEY;

// async function fetchHolidays() {
//   const currentDate = new Date();
//   const currentYear = currentDate.getFullYear();
//   const currentMonth = currentDate.getMonth() + 1; // JS months are 0-based

//   try {
//     const response = await axios.get(
//       "https://calendarific.com/api/v2/holidays",
//       {
//         params: {
//           api_key: API_KEY,
//           country: "IN",
//           year: currentYear,
//         },
//       }
//     );

//     // Filter holidays for the current month
//     const allHolidays = response.data.response.holidays;
//     const currentMonthHolidays = allHolidays.filter((holiday) => {
//       const holidayMonth = new Date(holiday.date.iso).getMonth() + 1;
//       return holidayMonth === currentMonth;
//     });

//     return currentMonthHolidays;
//   } catch (error) {
//     console.error("Error fetching holidays:", error.message);
//     return [];
//   }
// }

// module.exports = { fetchHolidays };
