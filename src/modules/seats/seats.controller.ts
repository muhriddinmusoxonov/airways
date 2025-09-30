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
import { SeatsService } from './seats.service';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';
import { PlanesService } from '../planes/planes.service';
import { ClassesService } from '../classes/classes.service';
import { ResData } from 'src/lib/resData';
import { Seat } from './entities/seat.entity';
import { PlaneIsNotFound } from '../planes/exception/PlanesExceptionErrors';
import { ClassIsNotFound } from '../classes/exception/ClassExceptionErrors';
import {
  SeatIsAlreadyExist,
  SeatIsNotFOund,
} from './exception/SeatExceptionErrors';

@Controller('seats')
export class SeatsController {
  constructor(
    private readonly seatsService: SeatsService,
    private readonly planeService: PlanesService,
    private readonly classService: ClassesService,
  ) {}

  @Post()
  async create(@Body() createSeatDto: CreateSeatDto) {
    const plane = await this.planeService.findOne(createSeatDto.planeId);
    if (plane === null) throw new PlaneIsNotFound();

    const classes = await this.classService.findOne(createSeatDto.classId);
    if (classes === null) throw new ClassIsNotFound();

    const seat = await this.seatsService.findBySeatNumberClassIdPlaneId(
      createSeatDto.seat_number,
      createSeatDto.classId,
      createSeatDto.planeId,
    );
    if (seat !== null) throw new SeatIsAlreadyExist();

    const data = await this.seatsService.create(createSeatDto);

    return new ResData<Seat>(201, 'created', data);
  }

  @Get()
  async findAll() {
    const data = await this.seatsService.findAll();

    return new ResData<Seat[]>(200, 'success', data);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const seat = await this.seatsService.findOne(id);
    if (seat === null) throw new SeatIsNotFOund();

    return new ResData<Seat>(200, 'success', seat);
  }

  @Put(':id')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateSeatDto: UpdateSeatDto,
  ) {
    const seat = await this.seatsService.findOne(id);
    if (seat === null) throw new SeatIsNotFOund();

    const plane =
      updateSeatDto.planeId !== undefined
        ? updateSeatDto.planeId
        : seat.planeId;
    const classId =
      updateSeatDto.classId !== undefined
        ? updateSeatDto.classId
        : seat.classId;

    const seat_number =
      updateSeatDto.seat_number !== undefined
        ? updateSeatDto.seat_number
        : seat.seat_number;

    const planeCheck = await this.planeService.findOne(plane);
    if (planeCheck === null) throw new PlaneIsNotFound();

    const classes = await this.classService.findOne(classId);
    if (classes === null) throw new ClassIsNotFound();

    const seatCheck = await this.seatsService.findBySeatNumberClassIdPlaneId(
      seat_number,
      classId,
      plane,
    );
    if (seatCheck !== null && seatCheck.id !== id)
      throw new SeatIsAlreadyExist();

    const data = await this.seatsService.update(id, updateSeatDto);

    return new ResData<Seat>(200, 'success', data);
  }

  @Delete(':id')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const seat = await this.seatsService.findOne(id);
    if (seat === null) throw new SeatIsNotFOund();

    const data = await this.seatsService.remove(id);

    return new ResData<Seat>(200, 'success', data);
  }
}
