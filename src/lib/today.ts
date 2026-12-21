// Today's date in India time, as YYYY-MM-DD
export const todayIST = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });