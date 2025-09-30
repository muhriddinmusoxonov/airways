import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Company } from '../../companies/entities/company.entity';
import { Seat } from '../../seats/entities/seat.entity';
import { Flight } from '../../flights/entities/flight.entity';

@Entity('planes')
export class Plane {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Company, (company) => company.planes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ name: 'company_id', type: 'int', nullable: false })
  companyId: number;

  @Column({ type: 'varchar', nullable: false, length: 32 })
  name: string;

  @Column({ type: 'varchar', nullable: false, length: 32 })
  model: string;

  @OneToMany(() => Seat, (seat) => seat.plane)
  seats: Seat[];

  @OneToMany(() => Flight, (flight) => flight.plane)
  flights: Flight[];
}
