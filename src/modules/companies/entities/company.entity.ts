import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Plane } from '../../planes/entities/plane.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 32, unique: true, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 32, nullable: false })
  country: string;

  @OneToMany(() => Plane, (plane) => plane.company)
  planes: Plane[];
}
