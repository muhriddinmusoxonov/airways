import { Injectable } from '@nestjs/common';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Seat } from './entities/seat.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeatsService {
  constructor(@InjectRepository(Seat) private seatsService: Repository<Seat>) {}
  async create(createSeatDto: CreateSeatDto): Promise<Seat> {
    const data = await this.seatsService.save(createSeatDto);

    return data;
  }

  async findAll(): Promise<Seat[]> {
    const data = await this.seatsService.find();
    return data;
  }

  async findOne(id: number): Promise<Seat | null> {
    const data = await this.seatsService.findOneBy({ id });

    return data;
  }

  async update(id: number, updateSeatDto: UpdateSeatDto) {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateSeatDto);

    await this.seatsService.save(data);

    return data;
  }

  async remove(id: number) {
    const data = this.findOne(id);

    await this.seatsService.delete(id);

    return data;
  }

  async findBySeatNumberClassIdPlaneId(
    seat_number: string,
    classId: number,
    planeId: number,
  ): Promise<Seat | null> {
    const data = await this.seatsService.findOneBy({
      seat_number,
      classId,
      planeId,
    });

    return data;
  }
}
