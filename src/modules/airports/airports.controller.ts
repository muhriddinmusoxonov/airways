import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { AirportsService } from './airports.service';
import { CreateAirportDto } from './dto/create-airport.dto';
import { UpdateAirportDto } from './dto/update-airport.dto';
import { CitiesService } from '../cities/cities.service';
import { ResData } from 'src/lib/resData';
import { Airport } from './entities/airport.entity';
import { CityIsNotFound } from '../cities/exception/CityExceptionErrors';
import {
  AirportIsAlreadyExist,
  AirportIsNotFound,
} from './exception/AirportExceptionErrors';

@Controller('airports')
export class AirportsController {
  constructor(
    private readonly airportsService: AirportsService,
    private readonly cityService: CitiesService,
  ) {}

  @Post()
  async create(@Body() createAirportDto: CreateAirportDto) {
    const city = await this.cityService.findOne(createAirportDto.cityId);
    if (city === null) throw new CityIsNotFound();

    const airport = await this.airportsService.findOneByName(
      createAirportDto.cityId,
      createAirportDto.name,
    );

    if (airport !== null) throw new AirportIsAlreadyExist();

    const data = await this.airportsService.create(createAirportDto);

    return new ResData<Airport>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.airportsService.findAll();

    return new ResData<Airport[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const airport = await this.airportsService.findOne(id);
    if (airport === null) throw new AirportIsNotFound();

    return new ResData<Airport>(200, 'success', airport);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateAirportDto: UpdateAirportDto,
  ) {
    const airportCheck = await this.airportsService.findOne(id);
    if (airportCheck === null) throw new AirportIsNotFound();

    const cityId =
      updateAirportDto.cityId !== undefined
        ? updateAirportDto.cityId
        : airportCheck.cityId;

    const name =
      updateAirportDto.name !== undefined
        ? updateAirportDto.name
        : airportCheck.name;

    const city = await this.cityService.findOne(cityId);
    if (city === null) throw new CityIsNotFound();

    const data = await this.airportsService.findOneByName(cityId, name);

    if (data !== null && data.id !== id) throw new AirportIsAlreadyExist();

    const newData = await this.airportsService.update(id, updateAirportDto);

    return new ResData<Airport>(200, 'success', newData);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const airport = await this.airportsService.findOne(id);
    if (airport === null) throw new AirportIsNotFound();

    const data = await this.airportsService.remove(id);

    return new ResData<Airport>(200, 'success', data);
  }
}
