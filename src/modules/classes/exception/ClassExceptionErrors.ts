import { HttpException } from '@nestjs/common';

export class ClassIsAlreadyExist extends HttpException {
  constructor() {
    super('Class is already exist', 400);
  }
}

export class ClassIsNotFound extends HttpException {
  constructor() {
    super('Class is not found', 404);
  }
}
