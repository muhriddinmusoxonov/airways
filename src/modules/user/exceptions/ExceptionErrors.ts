import { HttpException } from '@nestjs/common';

export class UserIsAlreadyExist extends HttpException {
  constructor() {
    super('User is already exist', 400);
  }
}

export class UserIsNotFound extends HttpException {
  constructor() {
    super('User is not found', 404);
  }
}
