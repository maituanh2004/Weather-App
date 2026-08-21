
const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const MONTH_NAMES = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

export function formatDate(dateString){

  const d = new Date(dateString);

  const day = DAY_NAMES[d.getDay()];
  const date = d.getDate();
  const month = MONTH_NAMES[d.getMonth()];

  return `${day}, ${date} ${month}`;
}

export function getDayName(dateString){

  const d = new Date(dateString);

  return DAY_NAMES[d.getDay()];
}