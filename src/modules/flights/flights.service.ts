import { Injectable } from '@nestjs/common';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Flight } from './entities/flight.entity';
import { Repository } from 'typeorm';
import { SearchFlightDto } from './dto/search-flight.dto';

@Injectable()
export class FlightsService {
  constructor(
    @InjectRepository(Flight) private flightRepository: Repository<Flight>,
  ) {}
  async create(createFlightDto: CreateFlightDto): Promise<Flight> {
    const data = await this.flightRepository.save(createFlightDto);

    return data;
  }

  async findAll(): Promise<Flight[]> {
    const data = await this.flightRepository.find();

    return data;
  }

  async findOne(id: number): Promise<Flight | null> {
    const data = await this.flightRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateFlightDto: UpdateFlightDto) {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateFlightDto);

    await this.flightRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Flight> {
    const data = await this.findOne(id);

    await this.flightRepository.delete(id);

    return data;
  }

  async checkFlight(
    planeId: number,
    departure_time: Date,
  ): Promise<Flight | null> {
    const data = await this.flightRepository.findOneBy({
      planeId,
      departure_time,
    });

    return data;
  }

  async search(searchDto: SearchFlightDto) {
    const { fromCity, toCity, departureDate, maxPrice, page, limit } =
      searchDto;

    const query = this.flightRepository.createQueryBuilder('flight');

    if (fromCity) {
      query.andWhere('flight.fromCity ILIKE :fromCity', {
        fromCity: `%${fromCity}%`,
      });
    }

    if (toCity) {
      query.andWhere('flight.toCity ILIKE :toCity', { toCity: `%${toCity}%` });
    }

    if (departureDate) {
      query.andWhere('DATE(flight.departure_time) = :date', {
        date: departureDate,
      });
    }

    if (maxPrice) {
      query.andWhere('flight.price <= :price', { price: maxPrice });
    }

    query.skip((page - 1) * limit).take(limit);

    const [data, total] = await query.getManyAndCount();

    return {
      total,
      page,
      limit,
      data,
    };
  }
}
