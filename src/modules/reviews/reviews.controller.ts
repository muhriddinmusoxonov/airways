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
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { UserService } from '../user/user.service';
import { FlightsService } from '../flights/flights.service';
import { ResData } from 'src/lib/resData';
import { Review } from './entities/review.entity';
import { UserIsNotFound } from '../user/exceptions/ExceptionErrors';
import { FlightIsNotFound } from '../flights/exception/FlightExceptionrror';
import { ReviewIsNotFound } from './exception/ReviewExceptionErrors';
import { JwtAuthGuard } from 'src/Guards/jwt-auth.guard';
import { RolesGuard } from 'src/Guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/middleware/roles.decorator';

@Controller('reviews')
export class ReviewsController {
  constructor(
    private readonly reviewsService: ReviewsService,
    private readonly userService: UserService,
    private readonly flightService: FlightsService,
  ) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  async create(@Body() createReviewDto: CreateReviewDto) {
    const user = await this.userService.findOne(createReviewDto.userId);
    if (user === null) throw new UserIsNotFound();

    const flight = await this.flightService.findOne(createReviewDto.flightId);
    if (flight === null) throw new FlightIsNotFound();

    const data = await this.reviewsService.create(createReviewDto);

    return new ResData<Review>(201, 'created', data);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findAll() {
    const data = await this.reviewsService.findAll();

    return new ResData<Review[]>(200, 'success', data);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async findOne(@Param('id', new ParseIntPipe()) id: number) {
    const review = await this.reviewsService.findOne(id);
    if (review === null) throw new ReviewIsNotFound();

    return new ResData<Review>(2000, 'success', review);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN', 'SUPER-ADMIN')
  async update(
    @Param('id', new ParseIntPipe()) id: number,
    @Body() updateReviewDto: UpdateReviewDto,
  ) {
    const review = await this.reviewsService.findOne(id);
    if (review === null) throw new ReviewIsNotFound();

    const userId =
      updateReviewDto.userId !== undefined
        ? updateReviewDto.userId
        : review.userId;
    const flightId =
      updateReviewDto.flightId !== undefined
        ? updateReviewDto.flightId
        : review.flightId;

    const user = await this.userService.findOne(userId);
    if (user === null) throw new UserIsNotFound();

    const flight = await this.flightService.findOne(flightId);
    if (flight === null) throw new FlightIsNotFound();

    const data = await this.reviewsService.update(id, updateReviewDto);
    return new ResData<Review>(200, 'success', data);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard, JwtAuthGuard)
  @Roles('ADMIN')
  async remove(@Param('id', new ParseIntPipe()) id: number) {
    const review = await this.reviewsService.findOne(id);
    if (review === null) throw new ReviewIsNotFound();

    const data = await this.reviewsService.remove(id);

    return new ResData<Review>(200, 'success', data);
  }

  @Get('search')
  async search(@Query('comment') comment: string) {
    const result = await this.reviewsService.searchByComment(comment);
    return new ResData(200, 'success', result);
  }
}
