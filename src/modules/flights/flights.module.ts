import { Module } from '@nestjs/common';
import { FlightsService } from './flights.service';
import { FlightsController } from './flights.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Flight } from './entities/flight.entity';
import { PlanesModule } from '../planes/planes.module';
import { AirportsModule } from '../airports/airports.module';

@Module({
  imports: [TypeOrmModule.forFeature([Flight]), PlanesModule, AirportsModule],
  controllers: [FlightsController],
  providers: [FlightsService],
  exports: [FlightsService],
})
export class FlightsModule {}
