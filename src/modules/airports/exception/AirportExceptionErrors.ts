import { HttpException } from '@nestjs/common';

export class AirportIsAlreadyExist extends HttpException {
  constructor() {
    super('Airport is already exist', 400);
  }
}

export class AirportIsNotFound extends HttpException {
  constructor() {
    super('Airport is not found', 404);
  }
}
