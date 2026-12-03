const initialAirtime = 1000;
const ratePerMinute = 15;
const callDurationMinutes = 12;

const callCost = ratePerMinute * callDurationMinutes;
const remainingAirtime = initialAirtime - callCost;

console.log(`After a ${callDurationMinutes}-minute call at ₦${ratePerMinute}/min, you have ₦${remainingAirtime} left from your ₦${initialAirtime} airtime.`); 
