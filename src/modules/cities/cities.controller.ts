import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
  Query,
} from '@nestjs/common';
import { CitiesService } from './cities.service';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { CountriesService } from '../countries/countries.service';
import { ResData } from 'src/lib/resData';
import { City } from './entities/city.entity';
import { CountryIsNotFound } from '../countries/exception/CountryExceptionErrors';
import {
  CityIsAlreadyExist,
  CityIsNotFound,
} from './exception/CityExceptionErrors';

@Controller('cities')
export class CitiesController {
  constructor(
    private readonly citiesService: CitiesService,
    private readonly countryService: CountriesService,
  ) {}

  @Post()
  async create(@Body() createCityDto: CreateCityDto) {
    const country = await this.countryService.findOne(createCityDto.countryId);
    if (country === null) throw new CountryIsNotFound();

    const city = await this.citiesService.findOneByName(createCityDto.name);
    if (city !== null) throw new CityIsAlreadyExist();

    const data = await this.citiesService.create(createCityDto);

    return new ResData<City>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.citiesService.findAll();

    return new ResData<City[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const city = await this.citiesService.findOne(id);
    if (city === null) throw new CityIsNotFound();

    return new ResData<City>(200, 'success', city);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateCityDto: UpdateCityDto,
  ) {
    const city = await this.citiesService.findOne(id);
    if (city === null) throw new CityIsNotFound();

    const countryId =
      updateCityDto.countryId !== undefined
        ? updateCityDto.countryId
        : city.countryId;

    const name =
      updateCityDto.name !== undefined ? updateCityDto.name : city.name;

    const country = await this.countryService.findOne(countryId);

    if (country === null) throw new CountryIsNotFound();

    const cityN = await this.citiesService.findOneByName(name);

    if (cityN !== null && cityN.id !== id) throw new CityIsAlreadyExist();

    const data = await this.citiesService.update(id, updateCityDto);

    return new ResData<City>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const city = await this.citiesService.findOne(id);
    if (city === null) throw new CityIsNotFound();

    const data = await this.citiesService.remove(id);

    return new ResData<City>(200, 'success', data);
  }

  @Get('search')
  async search(@Query('name') name: string) {
    const result = await this.citiesService.searchByname(name);
    return new ResData(200, 'success', result);
  }
}
