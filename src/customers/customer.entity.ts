import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import type { Vehicle } from '../vehicles/vehicle.entity.js';
import type { Appointment } from '../appointments/appointment.entity.js';

@Entity('customers')
export class Customer {
  @PrimaryGeneratedColumn({ name: 'customer_id' })
  customerId: number;

  @Column({ name: 'first_name', length: 50 })
  firstName: string;

  @Column({ name: 'last_name', length: 50 })
  lastName: string;

  @Column({ name: 'contact_number', length: 20 })
  contactNumber: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 255, nullable: true })
  address: string;

  @OneToMany('Vehicle', (vehicle: Vehicle) => vehicle.customer)
  vehicles: Vehicle[];

  @OneToMany('Appointment', (appointment: Appointment) => appointment.customer)
  appointments: Appointment[];
}
