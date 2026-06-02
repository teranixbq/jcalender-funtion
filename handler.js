function generateAnnualCalendarData(year) {
  const months = [
    "januari", "februari", "maret", "april", "mei", "juni",
    "juli", "agustus", "september", "oktober", "november", "desember"
  ];

  const data = [];
  for (let month = 0; month < 12; month++) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthData = {
      month: months[month],
      dates: []
    };

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const formattedMonth = (month + 1 < 10) ? `0${month + 1}` : month + 1;
      const formattedDay = (day < 10) ? `0${day}` : day;
      const formattedDate = `${year}-${formattedMonth}-${formattedDay}`;
      const isWeekend = (date.getDay() === 0 || date.getDay() === 6);
      monthData.dates.push({ date: formattedDate, weekend: isWeekend });
    }

    data.push(monthData);
  }

  return data;
}

function generateAnnualCalendar(req, res) {
  let { year } = req.query;
  if (!year || year == 0) {
    year = new Date().getFullYear();
  } else {
    year = parseInt(year, 10);
  }

  const data = generateAnnualCalendarData(year);
  const response = { status: true, message: 'berhasil', data };
  return res.status(200).json(response);
}

module.exports = { generateAnnualCalendar, generateAnnualCalendarData };
