import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Country } from '../../countries/entities/country.entity';
import { Airport } from '../../airports/entities/airport.entity';

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Country, (country) => country.cities, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'country_id' })
  country: Country;

  @Column({ name: 'country_id', type: 'int', nullable: false })
  countryId: number;

  @Column({ type: 'varchar', length: 32, unique: true, nullable: false })
  name: string;

  @OneToMany(() => Airport, (airport) => airport.city)
  airports: Airport[];
}
