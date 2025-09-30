import { Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking) private bookingRepository: Repository<Booking>,
  ) {}
  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    const data = await this.bookingRepository.save(createBookingDto);

    return data;
  }

  async findAll(): Promise<Booking[]> {
    const data = await this.bookingRepository.find();

    return data;
  }

  async findOne(id: number): Promise<Booking | null> {
    const data = await this.bookingRepository.findOneBy({ id });

    return data;
  }

  async update(
    id: number,
    updateBookingDto: UpdateBookingDto,
  ): Promise<Booking> {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateBookingDto);

    await this.bookingRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Booking> {
    const data = await this.findOne(id);
    await this.bookingRepository.delete(id);
    return data;
  }

  async checkBooking(
    userId: number,
    flightId: number,
  ): Promise<Booking | null> {
    const data = await this.bookingRepository.findOneBy({ userId, flightId });

    return data;
  }
}
