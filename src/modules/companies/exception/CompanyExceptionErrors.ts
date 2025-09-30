import { HttpException } from '@nestjs/common';

export class CompanyIsExist extends HttpException {
  constructor() {
    super('Company is already exist', 400);
  }
}

export class CompanyIsNotFound extends HttpException {
  constructor() {
    super('Company is not found', 404);
  }
}