import { HttpException } from '@nestjs/common';

export class BookingIsAlreadyExist extends HttpException {
  constructor() {
    super('Booking is already exist', 400);
  }
}

export class BookingIsNotFound extends HttpException {
  constructor() {
    super('Booking is not found', 404);
  }
}
