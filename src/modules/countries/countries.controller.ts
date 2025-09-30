import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
  Put,
} from '@nestjs/common';
import { CountriesService } from './countries.service';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { ResData } from 'src/lib/resData';
import { Country } from './entities/country.entity';
import {
  CountryIsAlreadyExist,
  CountryIsNotFound,
} from './exception/CountryExceptionErrors';

@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Post()
  async create(@Body() createCountryDto: CreateCountryDto) {
    const country = await this.countriesService.findByName(
      createCountryDto.name,
    );
    if (country !== null) throw new CountryIsAlreadyExist();

    const data = await this.countriesService.create(createCountryDto);

    return new ResData<Country>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.countriesService.findAll();

    return new ResData<Country[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.countriesService.findOne(id);
    if (data === null) throw new CountryIsNotFound();

    return new ResData<Country>(200, 'sucess', data);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateCountryDto: UpdateCountryDto,
  ) {
    const country = await this.countriesService.findOne(id);
    if (country === null) throw new CountryIsNotFound();

    if (updateCountryDto.name) {
      const checkName = await this.countriesService.findByName(
        updateCountryDto.name,
      );

      if (checkName !== null && checkName.id !== id)
        throw new CountryIsAlreadyExist();
    }

    const data = await this.countriesService.update(id, updateCountryDto);

    return new ResData<Country>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const country = await this.countriesService.findOne(id);
    if (country === null) throw new CountryIsNotFound();

    const data = await this.countriesService.remove(id);

    return new ResData<Country>(200, 'success', data);
  }
}
