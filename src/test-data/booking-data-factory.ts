import { faker } from '@faker-js/faker';

export interface BookingData {
  firstname: string;
  lastname: string;
  totalPrice: number;
  depositPaid: boolean;
  checkIn: string;
  checkOut: string;
  additionalNeeds: string;
}

const toDateString = (date: Date): string => date.toISOString().slice(0, 10);

export class BookingDataFactory {
  static createBookingData(overrides: Partial<BookingData> = {}): BookingData {
    return {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalPrice: faker.number.int({ min: 100, max: 1000 }),
      depositPaid: faker.datatype.boolean(),
      checkIn: toDateString(faker.date.past({ years: 1 })),
      checkOut: toDateString(faker.date.future({ years: 1 })),
      additionalNeeds: faker.string.sample(),
      ...overrides,
    };
  }
}
