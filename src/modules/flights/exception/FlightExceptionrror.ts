import { HttpException } from '@nestjs/common';

export class FlightIsAlreadyExist extends HttpException {
  constructor() {
    super('Flight is already exist', 400);
  }
}

export class FlightIsNotFound extends HttpException {
  constructor() {
    super('Flight is not found', 404);
  }
}
