import { calculateMonthlyRent, MonthlyRentRecord } from "../../src/StorageRent/StorageRent";

describe("calculateMonthlyRent function", () => {
  it("should return MonthlyRentRecords", () => {
    const baseMonthlyRent = 100.0;
    const leaseStartDate = new Date("2023-01-01T00:00:00");
    const windowStartDate = new Date("2023-01-01T00:00:00");
    const windowEndDate = new Date("2023-03-31T00:00:00");
    const dayOfMonthRentDue = 1;
    const rentRateChangeFrequency = 1;
    const rentChangeRate = 0.1;

    const result = calculateMonthlyRent(
      baseMonthlyRent,
      leaseStartDate,
      windowStartDate,
      windowEndDate,
      dayOfMonthRentDue,
      rentRateChangeFrequency,
      rentChangeRate,
    );

    const expectedResult = [
      {
        vacancy: false,
        rentAmount: 100.0,
        rentDueDate: new Date("2023-01-01T00:00:00"),
      },
      {
        vacancy: false,
        rentAmount: 110.0,
        rentDueDate: new Date("2023-02-01T00:00:00"),
      },
      {
        vacancy: false,
        rentAmount: 121.0,
        rentDueDate: new Date("2023-03-01T00:00:00"),
      },
    ];

    expect(result).toEqual(expectedResult);
  });

  it("should return MonthlyRentRecords validate first payment due date and first month pro-rate when lease start is before monthly due date", () => {
    const baseMonthlyRent = 100.0;
    const leaseStartDate = new Date("2023-01-01T00:00:00");
    const windowStartDate = new Date("2023-01-01T00:00:00");
    const windowEndDate = new Date("2023-03-31T00:00:00");
    const dayOfMonthRentDue = 15;
    const rentRateChangeFrequency = 1;
    const rentChangeRate = 0.1;

    const result = calculateMonthlyRent(
      baseMonthlyRent,
      leaseStartDate,
      windowStartDate,
      windowEndDate,
      dayOfMonthRentDue,
      rentRateChangeFrequency,
      rentChangeRate,
    );

    const expectedResult = [
      {
        vacancy: false,
        rentAmount: 46.67,
        rentDueDate: new Date("2023-01-01T00:00:00"),
      },
      {
        vacancy: false,
        rentAmount: 100,
        rentDueDate: new Date("2023-01-15T00:00:00"),
      },
      {
        vacancy: false,
        rentAmount: 110.0,
        rentDueDate: new Date("2023-02-15T00:00:00"),
      },
      {
        vacancy: false,
        rentAmount: 121.0,
        rentDueDate: new Date("2023-03-15T00:00:00"),
      },
    ];

    expect(result).toEqual(expectedResult);
  });

  describe("validation", () => {
    it("should throw an error if rentRateChangeFrequency is not a integer", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const dayOfMonthRentDue = 1;
      const rentChangeRate = 0.1;

      const rentRateChangeFrequency = 1.5;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("rentRateChangeFrequency must be a positive integer");
    });

    it("should throw an error if rentRateChangeFrequency is not a positive integer", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const dayOfMonthRentDue = 1;
      const rentChangeRate = 0.1;

      const rentRateChangeFrequency = -1;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("rentRateChangeFrequency must be a positive integer");
    });

    it("should throw an error if dayOfMonthRentDue is not a integer", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const rentChangeRate = 0.1;
      const rentRateChangeFrequency = 1;

      const dayOfMonthRentDue = 1.5;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("dayOfMonthRentDue must be an integer between 1 and 31");
    });

    it("should throw an error if dayOfMonthRentDue is not between 1 and 31", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const rentChangeRate = 0.1;
      const rentRateChangeFrequency = 1;

      const dayOfMonthRentDue = 49;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("dayOfMonthRentDue must be an integer between 1 and 31");
    });

    it("should throw an error if dayOfMonthRentDue is not between 1 and 31", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const rentChangeRate = 0.1;
      const rentRateChangeFrequency = 1;

      const dayOfMonthRentDue = 0;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("dayOfMonthRentDue must be an integer between 1 and 31");
    });

    it("should throw an error if windowStartDate is after windowEndDate", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const windowStartDate = new Date("2023-06-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const rentChangeRate = 0.1;
      const rentRateChangeFrequency = 1;
      const dayOfMonthRentDue = 31;

      expect(() =>
        calculateMonthlyRent(
          baseMonthlyRent,
          leaseStartDate,
          windowStartDate,
          windowEndDate,
          dayOfMonthRentDue,
          rentRateChangeFrequency,
          rentChangeRate,
        ),
      ).toThrow("windowStartDate cannot be after windowEndDate");
    });
  });

  describe("rentDueDate", () => {
    it("should return the lease start date as the first rentDueDate", () => {
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-01-08T00:00:00");
      const dayOfMonthRentDue = 15;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      const leaseRows = result.filter(
        (rentRecord: MonthlyRentRecord) => rentRecord.rentDueDate === leaseStartDate,
      );
      expect(result).toHaveLength(4);
      expect(leaseRows).toHaveLength(1);
      expect(result[0]).toHaveProperty("rentDueDate", leaseStartDate);
    });

    it("should return rentDueDate on the specified day of each month after the lease start", () => {
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-01-08T00:00:00");
      const dayOfMonthRentDue = 15;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      const resultAfterLeaseDate = result
        .slice(1)
        .map((rentRecord: MonthlyRentRecord) => rentRecord.rentDueDate);

      expect(result).toHaveLength(4);
      expect(resultAfterLeaseDate).toEqual([
        new Date("2023-01-15T00:00:00"),
        new Date("2023-02-15T00:00:00"),
        new Date("2023-03-15T00:00:00"),
      ]);
    });

    it("should return the month last day if the rent due day is greater than the number of days in the month", () => {
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const dayOfMonthRentDue = 31;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(4);
      expect(result[2]).toHaveProperty("rentDueDate", new Date("2023-02-28T00:00:00"));
    });

    it("should return February 29th as the last day of the month in a leap year", () => {
      const windowStartDate = new Date("2024-01-01T00:00:00");
      const windowEndDate = new Date("2024-03-31T00:00:00");
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-12-31T00:00:00");
      const dayOfMonthRentDue = 31;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(3);
      expect(result[1]).toHaveProperty("rentDueDate", new Date("2024-02-29T00:00:00"));
    });

    it("should return February 29th for leap years divisible by 400", () => {
      const windowStartDate = new Date("2000-01-01T00:00:00");
      const windowEndDate = new Date("2000-03-31T00:00:00");
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("1999-12-31T00:00:00");
      const dayOfMonthRentDue = 31;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(3);
      expect(result[1]).toHaveProperty("rentDueDate", new Date("2000-02-29T00:00:00"));
    });
  });

  describe("vacancy", () => {
    it("should return vacancy true if rent due date is before lease start date", () => {
      const baseMonthlyRent = 100.0;
      const dayOfMonthRentDue = 1;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-04-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(3);
      expect(result.every((rentRecord: MonthlyRentRecord) => rentRecord.vacancy === true)).toBe(
        true,
      );
    });

    it("should return vacancy false if rent due date is the same as lease start date", () => {
      const baseMonthlyRent = 100.0;
      const dayOfMonthRentDue = 1;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2023-03-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(3);
      expect(result[2]).toHaveProperty("rentDueDate", leaseStartDate); // Make sure result[2] is the record to be tested
      expect(result[2]).toHaveProperty("vacancy", false);
    });

    it("should return vacancy false if rent due date is after lease start date", () => {
      const baseMonthlyRent = 100.0;
      const dayOfMonthRentDue = 1;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;

      const leaseStartDate = new Date("2022-12-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(3);
      expect(result.every((rentRecord: MonthlyRentRecord) => rentRecord.vacancy === false)).toBe(
        true,
      );
    });
  });

  describe("rent changes", () => {
    it("should increase rent every X months while the unit is rented", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 2;
      const rentChangeRate = 0.1;
      const dayOfMonthRentDue = 15;

      const windowStartDate = new Date("2023-03-15T00:00:00");
      const windowEndDate = new Date("2023-07-31T00:00:00");
      const leaseStartDate = new Date("2023-01-15T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(5);
      expect(result).toMatchObject([
        { rentDueDate: new Date("2023-03-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-04-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-05-15T00:00:00"), rentAmount: 110, vacancy: false },
        { rentDueDate: new Date("2023-06-15T00:00:00"), rentAmount: 110, vacancy: false },
        { rentDueDate: new Date("2023-07-15T00:00:00"), rentAmount: 121, vacancy: false },
      ]);
    });

    it("should not increase rent if the unit is vacant", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 2;
      const rentChangeRate = 0.1;
      const dayOfMonthRentDue = 15;

      const windowStartDate = new Date("2023-03-15T00:00:00");
      const windowEndDate = new Date("2023-07-31T00:00:00");
      const leaseStartDate = new Date("2023-08-15T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(5);
      expect(result).toMatchObject([
        { rentDueDate: new Date("2023-03-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-04-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-05-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-06-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-07-15T00:00:00"), rentAmount: 100, vacancy: true },
      ]);
    });

    it("should decrease rent every X months while the unit is vacant", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 2;
      const rentChangeRate = -0.1;
      const dayOfMonthRentDue = 15;

      const windowStartDate = new Date("2023-03-15T00:00:00");
      const windowEndDate = new Date("2023-07-31T00:00:00");
      const leaseStartDate = new Date("2023-08-15T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(5);
      expect(result).toMatchObject([
        { rentDueDate: new Date("2023-03-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-04-15T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-05-15T00:00:00"), rentAmount: 90, vacancy: true },
        { rentDueDate: new Date("2023-06-15T00:00:00"), rentAmount: 90, vacancy: true },
        { rentDueDate: new Date("2023-07-15T00:00:00"), rentAmount: 81, vacancy: true },
      ]);
    });

    it("should not decrease rent if the unit is rented", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 2;
      const rentChangeRate = -0.1;
      const dayOfMonthRentDue = 15;

      const windowStartDate = new Date("2023-03-15T00:00:00");
      const windowEndDate = new Date("2023-07-31T00:00:00");
      const leaseStartDate = new Date("2023-01-15T00:00:00");

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      expect(result).toHaveLength(5);
      expect(result).toMatchObject([
        { rentDueDate: new Date("2023-03-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-04-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-05-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-06-15T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-07-15T00:00:00"), rentAmount: 100, vacancy: false },
      ]);
    });

    it("should not increase rent on the change date when the lease starts on that same day", () => {
      const baseMonthlyRent = 100.0;
      const leaseStartDate = new Date("2023-02-01T00:00:00");
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");
      const dayOfMonthRentDue = 1;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0.1;
    
      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );
    
      expect(result).toHaveLength(3);
      expect(result).toMatchObject([
        { rentDueDate: new Date("2023-01-01T00:00:00"), rentAmount: 100, vacancy: true },
        { rentDueDate: new Date("2023-02-01T00:00:00"), rentAmount: 100, vacancy: false },
        { rentDueDate: new Date("2023-03-01T00:00:00"), rentAmount: 110, vacancy: false },
      ]);
    });
  });

  describe("proration", () => {
    it("should prorate only the first payment when lease starts before the rent due day", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const leaseStartDate = new Date("2023-01-01T00:00:00");
      const dayOfMonthRentDue = 15;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      // 100 * (15 - 1)/30 = 46.66
      const expectedRentAmount = 46.67;

      expect(result).toHaveLength(4);
      expect(result[0].rentDueDate).toEqual(leaseStartDate);
      expect(result[0]).toHaveProperty("rentAmount", expectedRentAmount);
      expect(result[1]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[2]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[3]).toHaveProperty("rentAmount", baseMonthlyRent);
    });

    it("should prorate only the first payment when lease starts after the rent due day", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;
      const windowStartDate = new Date("2023-01-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const leaseStartDate = new Date("2023-01-20T00:00:00");
      const dayOfMonthRentDue = 15;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      // 100 * (1 - (20 - 15)/30) = 83.33
      const expectedRentAmount = 83.33;

      expect(result).toHaveLength(4);
      expect(result[0]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[1].rentDueDate).toEqual(leaseStartDate);
      expect(result[1]).toHaveProperty("rentAmount", expectedRentAmount);
      expect(result[2]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[3]).toHaveProperty("rentAmount", baseMonthlyRent);
    });

    it("should use the month last day as the rent due day when prorating", () => {
      const baseMonthlyRent = 100.0;
      const rentRateChangeFrequency = 1;
      const rentChangeRate = 0;
      const windowStartDate = new Date("2023-02-01T00:00:00");
      const windowEndDate = new Date("2023-03-31T00:00:00");

      const leaseStartDate = new Date("2023-02-05T00:00:00");
      const dayOfMonthRentDue = 31;

      const result = calculateMonthlyRent(
        baseMonthlyRent,
        leaseStartDate,
        windowStartDate,
        windowEndDate,
        dayOfMonthRentDue,
        rentRateChangeFrequency,
        rentChangeRate,
      );

      // 100 * (28 - 5)/30 = 76.66
      const expectedRentAmount = 76.67;

      expect(result).toHaveLength(3);
      expect(result[0].rentDueDate).toEqual(leaseStartDate);
      expect(result[0]).toHaveProperty("rentAmount", expectedRentAmount);
      expect(result[1]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[1].rentDueDate).toEqual(new Date("2023-02-28T00:00:00"));
      expect(result[2]).toHaveProperty("rentAmount", baseMonthlyRent);
      expect(result[2].rentDueDate).toEqual(new Date("2023-03-31T00:00:00"));
    });
  });
  
  it("should not return rent due dates outside the window", () => {
    const baseMonthlyRent = 100.0;
    const rentRateChangeFrequency = 1;
    const rentChangeRate = 0;
    const dayOfMonthRentDue = 15;

    const windowStartDate = new Date("2023-01-20T00:00:00");
    const windowEndDate = new Date("2023-03-10T00:00:00");
    const leaseStartDate = new Date("2022-12-15T00:00:00");

    const result = calculateMonthlyRent(
      baseMonthlyRent,
      leaseStartDate,
      windowStartDate,
      windowEndDate,
      dayOfMonthRentDue,
      rentRateChangeFrequency,
      rentChangeRate,
    );

    const dueDates = result.map((rentRecord) => rentRecord.rentDueDate)

    expect(dueDates).not.toContainEqual(new Date("2023-01-15T00:00:00"))
    expect(dueDates).not.toContainEqual(new Date("2023-03-15T00:00:00"))
    expect(dueDates).toEqual([new Date("2023-02-15T00:00:00")]);
  });
});
