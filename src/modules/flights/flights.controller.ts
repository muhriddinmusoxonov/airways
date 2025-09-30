import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Query,
} from '@nestjs/common';
import { FlightsService } from './flights.service';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';
import { PlanesService } from '../planes/planes.service';
import { AirportsService } from '../airports/airports.service';
import { ResData } from 'src/lib/resData';
import { Flight } from './entities/flight.entity';
import { PlaneIsNotFound } from '../planes/exception/PlanesExceptionErrors';
import { AirportIsNotFound } from '../airports/exception/AirportExceptionErrors';
import {
  FlightIsAlreadyExist,
  FlightIsNotFound,
} from './exception/FlightExceptionrror';
import { Roles } from 'src/middleware/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/Guards/roles.guard';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { SearchFlightDto } from './dto/search-flight.dto';

@Controller('flights')
export class FlightsController {
  constructor(
    private readonly flightsService: FlightsService,
    private readonly planeService: PlanesService,
    private readonly airportService: AirportsService,
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async create(@Body() createFlightDto: CreateFlightDto) {
    const plane = await this.planeService.findOne(createFlightDto.planeId);
    if (plane === null) throw new PlaneIsNotFound();

    const fromAirport = await this.airportService.findOne(
      createFlightDto.fromAirportId,
    );
    if (fromAirport === null) throw new AirportIsNotFound();

    const toAirport = await this.airportService.findOne(
      createFlightDto.toAirportId,
    );
    if (toAirport === null) throw new AirportIsNotFound();

    const checkFlight = await this.flightsService.checkFlight(
      createFlightDto.planeId,
      new Date(createFlightDto.departure_time),
    );

    if (checkFlight !== null) throw new FlightIsAlreadyExist();

    const data = await this.flightsService.create(createFlightDto);

    return new ResData<Flight>(201, 'created', data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findAll() {
    const data = await this.flightsService.findAll();

    return new ResData<Flight[]>(200, 'success', data);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const data = await this.flightsService.findOne(id);
    if (data === null) throw new FlightIsNotFound();

    return new ResData<Flight>(200, 'success', data);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateFlightDto: UpdateFlightDto,
  ) {
    const flight = await this.flightsService.findOne(id);
    if (flight === null) throw new FlightIsNotFound();

    const planeId =
      updateFlightDto.planeId !== undefined
        ? updateFlightDto.planeId
        : flight.planeId;
    const fromAirportId =
      updateFlightDto.fromAirportId !== undefined
        ? updateFlightDto.fromAirportId
        : flight.fromAirportId;
    const toAirportId =
      updateFlightDto.toAirportId !== undefined
        ? updateFlightDto.toAirportId
        : flight.toAirportId;
    const departure_time =
      updateFlightDto.departure_time !== undefined
        ? new Date(updateFlightDto.departure_time)
        : flight.departure_time;

    const plane = await this.planeService.findOne(planeId);
    if (plane === null) throw new PlaneIsNotFound();

    const fromAirport = await this.airportService.findOne(fromAirportId);
    if (fromAirport === null) throw new AirportIsNotFound();

    const toAirport = await this.airportService.findOne(toAirportId);
    if (toAirport === null) throw new AirportIsNotFound();

    const checkFlight = await this.flightsService.checkFlight(
      planeId,
      departure_time,
    );

    if (checkFlight !== null && checkFlight.id !== id)
      throw new FlightIsAlreadyExist();

    const data = await this.flightsService.update(id, updateFlightDto);

    return new ResData<Flight>(200, 'success', data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const flight = await this.flightsService.findOne(id);
    if (flight === null) throw new FlightIsNotFound();

    const data = await this.flightsService.remove(id);

    return new ResData<Flight>(200, 'success', data);
  }

  @Get('search')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('USER', 'ADMIN', 'SUPER-ADMIN')
  async search(@Query() searchDto: SearchFlightDto) {
    const result = await this.flightsService.search(searchDto);
    return new ResData(200, 'success', result);
  }
}
