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
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { UserService } from '../user/user.service';
import { FlightsService } from '../flights/flights.service';
import { SeatsService } from '../seats/seats.service';
import { ResData } from 'src/lib/resData';
import { Booking } from './entities/booking.entity';
import { UserIsNotFound } from '../user/exceptions/ExceptionErrors';
import { FlightIsNotFound } from '../flights/exception/FlightExceptionrror';
import {
  SeatIsBooked,
  SeatIsNotFOund,
} from '../seats/exception/SeatExceptionErrors';
import {
  BookingIsAlreadyExist,
  BookingIsNotFound,
} from './exception/BookingExceptionErrors';
import { Roles } from 'src/middleware/roles.decorator';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly userService: UserService,
    private readonly flightService: FlightsService,
    private readonly seatService: SeatsService,
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async create(@Body() createBookingDto: CreateBookingDto) {
    const user = await this.userService.findOne(createBookingDto.userId);
    if (user === null) throw new UserIsNotFound();

    const flight = await this.flightService.findOne(createBookingDto.flightId);
    if (flight === null) throw new FlightIsNotFound();

    const seat = await this.seatService.findOne(createBookingDto.seatId);
    if (seat === null) throw new SeatIsNotFOund();

    const checkBooking = await this.bookingsService.checkBooking(
      createBookingDto.userId,
      createBookingDto.flightId,
    );

    if (checkBooking !== null && checkBooking.status !== 'CANCELLED') {
      throw new BookingIsAlreadyExist();
    }

    if (seat.is_available !== true) throw new SeatIsBooked();

    const data = await this.bookingsService.create(createBookingDto);

    user.loyalty_points = ++user.loyalty_points;
    await this.userService.update(user.id, user);

    seat.is_available = false;
    await this.seatService.update(seat.id, seat);

    return new ResData<Booking>(201, 'created', data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findAll() {
    const data = await this.bookingsService.findAll();

    return new ResData<Booking[]>(200, 'success', data);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const book = await this.bookingsService.findOne(id);
    if (book === null) throw new BookingIsNotFound();

    return new ResData<Booking>(200, 'success', book);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateBookingDto: UpdateBookingDto,
  ) {
    const book = await this.bookingsService.findOne(id);
    if (!book) throw new BookingIsNotFound();

    const userId = updateBookingDto.userId ?? book.userId;
    const flightId = updateBookingDto.flightId ?? book.flightId;
    const seatId = updateBookingDto.seatId ?? book.seatId;

    const user = await this.userService.findOne(userId);
    if (!user) throw new UserIsNotFound();

    const flight = await this.flightService.findOne(flightId);
    if (!flight) throw new FlightIsNotFound();

    const seat = await this.seatService.findOne(seatId);
    if (!seat) throw new SeatIsNotFOund();

    const checkBooking = await this.bookingsService.checkBooking(
      userId,
      flightId,
    );
    if (
      checkBooking &&
      checkBooking.status !== 'CANCELLED' &&
      checkBooking.id !== id
    ) {
      throw new BookingIsAlreadyExist();
    }

    if (book.seatId !== seatId) {
      const oldSeat = await this.seatService.findOne(book.seatId);
      if (oldSeat) {
        oldSeat.is_available = true;
        await this.seatService.update(oldSeat.id, oldSeat);
      }

      if (!seat.is_available) throw new SeatIsBooked();
      seat.is_available = false;
      await this.seatService.update(seat.id, seat);
    }

    if (book.userId !== userId) {
      const oldUser = await this.userService.findOne(book.userId);
      if (oldUser) {
        oldUser.loyalty_points = Math.max(0, oldUser.loyalty_points - 1);
        await this.userService.update(oldUser.id, oldUser);
      }

      user.loyalty_points++;
      await this.userService.update(user.id, user);
    }

    const data = await this.bookingsService.update(id, {
      ...updateBookingDto,
      userId,
      flightId,
      seatId,
    });

    return new ResData<Booking>(200, 'success', data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const book = await this.bookingsService.findOne(id);
    if (!book) throw new BookingIsNotFound();

    const seat = await this.seatService.findOne(book.seatId);
    if (seat) {
      seat.is_available = true;
      await this.seatService.update(seat.id, seat);
    }

    const user = await this.userService.findOne(book.userId);
    if (user) {
      user.loyalty_points = Math.max(0, user.loyalty_points - 1);
      await this.userService.update(user.id, user);
    }

    const data = await this.bookingsService.remove(id);

    return new ResData<Booking>(200, 'success', data);
  }
}
