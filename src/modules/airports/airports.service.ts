import { Injectable } from '@nestjs/common';
import { CreateAirportDto } from './dto/create-airport.dto';
import { UpdateAirportDto } from './dto/update-airport.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Airport } from './entities/airport.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AirportsService {
  constructor(
    @InjectRepository(Airport) private airportRepository: Repository<Airport>,
  ) {}
  async create(createAirportDto: CreateAirportDto): Promise<Airport> {
    const data = await this.airportRepository.save(createAirportDto);

    return data;
  }

  async findAll(): Promise<Airport[]> {
    const data = await this.airportRepository.find();

    return data;
  }

  async findOne(id: number): Promise<Airport | null> {
    const data = await this.airportRepository.findOneBy({ id });

    return data;
  }

  async update(id: number, updateAirportDto: UpdateAirportDto) {
    const oldData = await this.findOne(id);

    const data = Object.assign(oldData, updateAirportDto);

    await this.airportRepository.save(data);

    return data;
  }

  async remove(id: number): Promise<Airport> {
    const data = await this.findOne(id);

    await this.airportRepository.delete(id);

    return data;
  }

  async findOneByName(cityId: number, name: string): Promise<Airport | null> {
    const data = await this.airportRepository.findOneBy({ name, cityId });

    return data;
  }
}
