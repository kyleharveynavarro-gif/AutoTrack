import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import type { Customer } from '../customers/customer.entity.js';
import type { Appointment } from '../appointments/appointment.entity.js';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn({ name: 'vehicle_id' })
  vehicleId: number;

  @Column({ name: 'customer_id' })
  customerId: number;

  @ManyToOne('Customer', (customer: Customer) => customer.vehicles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column({ name: 'plate_number', unique: true, length: 20 })
  plateNumber: string;

  @Column({ length: 50 })
  make: string;

  @Column({ length: 50 })
  model: string;

  @Column({ type: 'int' })
  year: number;

  @Column({ name: 'vehicle_type', length: 30 })
  vehicleType: string;

  @OneToMany('Appointment', (appointment: Appointment) => appointment.vehicle)
  appointments: Appointment[];
}
