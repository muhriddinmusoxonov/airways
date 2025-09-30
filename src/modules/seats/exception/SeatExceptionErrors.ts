import { HttpException } from '@nestjs/common';

export class SeatIsAlreadyExist extends HttpException {
  constructor() {
    super('Seat is already exist', 400);
  }
}

export class SeatIsNotFOund extends HttpException {
  constructor() {
    super('Seat is not found', 404);
  }
}

export class SeatIsBooked extends HttpException {
  constructor() {
    super('Seat is booked', 400);
  }
}
