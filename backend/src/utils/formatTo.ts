import { STATUS_CODE } from '@/constants/messages';
import { format, parse } from 'date-fns';
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';

//convert 24Hr time to 12 Hr timeformat
export const formatTo12Hour = (time24: string): string => {
  const parsed = parse(time24, 'HH:mm', new Date());
  return format(parsed, 'h:mm a'); // → "2:30 PM"
};

//date string to dd/mm/yy
export const formatDateTo = (date: string) => {
  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return formattedDate;
};


// convert dateString to UTC Date from a timezone and returns Date only
export const toUTC_Date = (date: string, time: string, timezone: string): Date => {
  const localDate = new Date(date);
  const [hours, minutes] = time.split(':').map(Number);
  localDate.setHours(hours, minutes, 0, 0);

  //convert from user's timezone to UTC
  const utcDateTime = fromZonedTime(localDate, timezone);

  //  UTC  date only
  return new Date(Date.UTC(utcDateTime.getUTCFullYear(), utcDateTime.getUTCMonth(), utcDateTime.getUTCDate()));
};



//----------create UTC date Time
export const createUtcDateTime = (date: string, time: string, timezone: string): Date => {
 const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error(`Invalid date string: ${date}`);
  }

  // Extract YYYY-MM-DD in the target timezone so the calendar day matches the user's zone
  const ymd = formatInTimeZone(parsedDate, timezone, "yyyy-MM-dd");
  const [rawHours = "0", rawMinutes = "0"] = time.trim().split(":");
  const hours = rawHours.padStart(2, "0");
  const minutes = rawMinutes.padStart(2, "0");

  return fromZonedTime(`${ymd}T${hours}:${minutes}:00`, timezone);
};


//Convert a Date into a date string (dateonly)
export const toDateStr = (d: Date | string): string =>
  typeof d === 'string' ? d.slice(0, 10) : d.toISOString().slice(0, 10);



//Check whether a date is valid
export const isRealDate = (s: string) => {
  const d = new Date(`${s}T00:00:00Z`);
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; // rejects 2026-02-31
};


// Converts a time string (AM/PM or 24-hour format) into total minutes from midnight for easy time comparison.
export const toMinutes = (timeStr:string):number => {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (!match) {
    throw new Error(`Invalid time format: ${timeStr}`);
  }


  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toUpperCase();
  if (minutes > 59 || hours > (period ? 12 : 23) || hours < (period ? 1 : 0)) {
    throw new Error(`Invalid time: ${timeStr}`);
  }

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  

  return hours * 60 + minutes;
};