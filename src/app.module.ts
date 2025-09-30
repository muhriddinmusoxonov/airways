import { Module } from '@nestjs/common';
import { UserModule } from './modules/user/user.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { CountriesModule } from './modules/countries/countries.module';
import { SeatsModule } from './modules/seats/seats.module';
import { FlightsModule } from './modules/flights/flights.module';
import { BookingsModule } from './modules/bookings/bookings.module';
import { PlanesModule } from './modules/planes/planes.module';
import { CitiesModule } from './modules/cities/cities.module';
import { ReviewsModule } from './modules/reviews/reviews.module';
import { ClassesModule } from './modules/classes/classes.module';
import { AirportsModule } from './modules/airports/airports.module';
import { NewsModule } from './modules/news/news.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './modules/user/entities/user.entity';
import { Review } from './modules/reviews/entities/review.entity';
import { Booking } from './modules/bookings/entities/booking.entity';
import { Airport } from './modules/airports/entities/airport.entity';
import { City } from './modules/cities/entities/city.entity';
import { ClassEntity } from './modules/classes/entities/class.entity';
import { Company } from './modules/companies/entities/company.entity';
import { Country } from './modules/countries/entities/country.entity';
import { Flight } from './modules/flights/entities/flight.entity';
import { News } from './modules/news/entities/news.entity';
import { Plane } from './modules/planes/entities/plane.entity';
import { Seat } from './modules/seats/entities/seat.entity';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '20050717',
      database: 'airways',
      entities: [
        User,
        Review,
        Booking,
        Airport,
        City,
        ClassEntity,
        Company,
        Country,
        Flight,
        News,
        Plane,
        Seat,
      ],
      synchronize: true,
      autoLoadEntities: true,
    }),
    UserModule,
    CompaniesModule,
    CountriesModule,
    SeatsModule,
    FlightsModule,
    BookingsModule,
    PlanesModule,
    CitiesModule,
    ReviewsModule,
    ClassesModule,
    AirportsModule,
    NewsModule,
    AuthModule,
  ],
})
export class AppModule {}
