import { HttpException } from '@nestjs/common';

export class CountryIsAlreadyExist extends HttpException {
  constructor() {
    super('Country is already exist', 400);
  }
}

export class CountryIsNotFound extends HttpException {
  constructor() {
    super('Country is not found', 404);
  }
}
