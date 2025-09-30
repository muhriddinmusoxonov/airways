import { HttpException } from '@nestjs/common';

export class NewsIsNotFound extends HttpException {
  constructor() {
    super('News is not found', 404);
  }
}
