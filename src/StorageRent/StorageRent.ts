export type MonthlyRentRecord = {
  vacancy: boolean;
  rentAmount: number;
  rentDueDate: Date;
};

export type MonthlyRentRecords = Array<MonthlyRentRecord>;

/**
 * Determines the vacancy, rent amount and due date for each month in a given time window
 *
 * @param baseMonthlyRent : The base or starting monthly rent for unit (Number)
 * @param leaseStartDate : The date that the tenant's lease starts (Date)
 * @param windowStartDate : The first date of the given time window (Date)
 * @param windowEndDate : The last date of the given time window (Date)
 * @param dayOfMonthRentDue : The day of each month on which rent is due (Number)
 * @param rentRateChangeFrequency : The frequency in months the rent is changed (Number)
 * @param rentChangeRate : The rate to increase or decrease rent, input as decimal (not %), positive for increase, negative for decrease (Number),
 * @returns Array<MonthlyRentRecord>;
 */
export function calculateMonthlyRent(
  baseMonthlyRent: number,
  leaseStartDate: Date,
  windowStartDate: Date,
  windowEndDate: Date,
  dayOfMonthRentDue: number,
  rentRateChangeFrequency: number,
  rentChangeRate: number,
) {
  if (!Number.isInteger(rentRateChangeFrequency) || rentRateChangeFrequency < 1) {
    throw new Error("rentRateChangeFrequency must be a positive integer");
  }
  if (!Number.isInteger(dayOfMonthRentDue) || dayOfMonthRentDue < 1 || dayOfMonthRentDue > 31) {
    throw new Error("dayOfMonthRentDue must be an integer between 1 and 31");
  }
  if (windowStartDate > windowEndDate) {
    throw new Error("windowStartDate cannot be after windowEndDate");
  }

  const monthlyRentRecords: MonthlyRentRecords = [];
  let rentAmount = baseMonthlyRent;
  
  const monthStartDates = getFirstDaysOfMonthsBetween(windowStartDate, windowEndDate);
  monthStartDates.forEach((monthStartDate, monthsSinceWindowStart) => {
    const year = monthStartDate.getFullYear();
    const month = monthStartDate.getMonth();

    // Rent Due Date + Vacancy
    const lastDay = new Date(year, month + 1, 0).getDate();
    const rentDueDay = Math.min(dayOfMonthRentDue, lastDay);
    const rentDueDate = new Date(year, month, rentDueDay);
    const vacancy = rentDueDate < leaseStartDate ? true : false;

    // Rent changes
    const isRentChangeMonth = monthsSinceWindowStart > 0 && monthsSinceWindowStart % rentRateChangeFrequency === 0;
    const isRentedOnChangeDate = leaseStartDate < monthStartDate;
    const isChangeRentAllowed =
      (rentChangeRate > 0 && isRentedOnChangeDate) || (rentChangeRate < 0 && !isRentedOnChangeDate);

    if (isRentChangeMonth && isChangeRentAllowed) {
      rentAmount = calculateNewMonthlyRent(rentAmount, rentChangeRate);
    }

    // Pro rate
    const isLeaseMonth =
      year === leaseStartDate.getFullYear() && month === leaseStartDate.getMonth();
    const leaseDay = leaseStartDate.getDate();
    const leaseStartsBeforeDueDay = leaseDay < rentDueDay
    const shouldProrate = isLeaseMonth && leaseDay !== rentDueDay
    const prorateMonthDays = 30;

    let proRateRow: MonthlyRentRecord | undefined;
    if (shouldProrate) {
      const fraction = leaseStartsBeforeDueDay ? 
      (rentDueDay - leaseDay) / prorateMonthDays : 
      1 - (leaseDay - rentDueDay) / prorateMonthDays;

      proRateRow = {
        vacancy: false,
        rentAmount: rentAmount * fraction,
        rentDueDate: leaseStartDate,
      };
    }

    const regularRow: MonthlyRentRecord = { vacancy, rentAmount, rentDueDate };
    const rows: MonthlyRentRecords = [regularRow]
    if (proRateRow) {
      if (leaseStartsBeforeDueDay) rows.unshift(proRateRow)
      else rows.push(proRateRow)
    }

    rows.forEach((row) => {
      const isWithinWindow = row.rentDueDate >= windowStartDate && row.rentDueDate <= windowEndDate;
      if (isWithinWindow) {
        monthlyRentRecords.push({ ...row, rentAmount: Math.round(row.rentAmount * 100) / 100 });
      }
    });
  });

  return monthlyRentRecords;
}

/**
 * Returns the first days of each month within a date range
 * @param startDate : The first date of the range (Date)
 * @param endDate : The last date of the range (Date)
 * @returns Array<Date>;
 *
 */
function getFirstDaysOfMonthsBetween(startDate: Date, endDate: Date): Date[] {
  const months: Date[] = [];

  let start = new Date(startDate.getFullYear(), startDate.getMonth(), 1);

  while (start <= endDate) {
    months.push(start);
    start = new Date(start.getFullYear(), start.getMonth() + 1, 1);
  }
  return months;
}

/**
 * Calculates the new monthly rent
 *
 * @param baseMonthlyRent : the base amount of rent
 * @param rentChangeRate : the rate that rent my increase or decrease (positive for increase, negative for decrease)
 * @returns number
 *
 */
function calculateNewMonthlyRent(baseMonthlyRent: number, rentChangeRate: number) {
  return baseMonthlyRent * (1 + rentChangeRate);
}
/**
 * Determines if the year is a leap year
 *
 * @param year
 * @returns boolean
 *
 */
function isLeapYear(year: number) {
  return year % 4 == 0 && year % 100 != 0;
}

/**
 Why isLeapYear was not used?
 1. Javascript Date already calculate the last day considering leap years.
 2. This helper has an implementation issue, is not considering divisions by 400

 Proposed fix:
 return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
 https://stackoverflow.com/questions/16353211/check-if-year-is-leap-year-in-javascript
*/
