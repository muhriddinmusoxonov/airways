import { HttpException } from '@nestjs/common';

export class CityIsAlreadyExist extends HttpException {
  constructor() {
    super('City is already exist', 400);
  }
}

export class CityIsNotFound extends HttpException {
  constructor() {
    super('City is not found', 404);
  }
}
