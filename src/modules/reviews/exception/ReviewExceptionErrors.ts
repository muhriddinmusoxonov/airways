import { HttpException } from '@nestjs/common';

export class ReviewIsNotFound extends HttpException {
  constructor() {
    super('Review is not found', 404);
  }
}
