import { HttpException } from '@nestjs/common';

export class PlaneIsNotFound extends HttpException {
  constructor() {
    super('Plane is not found', 404);
  }
}
