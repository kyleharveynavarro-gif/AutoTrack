import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserAccount } from './users/user-account.entity.js';
import { Customer } from './customers/customer.entity.js';
import { Vehicle } from './vehicles/vehicle.entity.js';
import { Service } from './services/service.entity.js';
import { Appointment } from './appointments/appointment.entity.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { VehiclesModule } from './vehicles/vehicles.module.js';
import { ServicesModule } from './services/services.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 3306),
        username: configService.get<string>('DB_USER', 'root'),
        password: configService.get<string>('DB_PASSWORD', ''),
        database: configService.get<string>('DB_NAME', 'autotrack_db'),
        entities: [
          UserAccount,
          Customer,
          Vehicle,
          Service,
          Appointment,
        ],
        synchronize: true, // Development mode: auto-creates tables
        logging: true,
      }),
    }),
    UsersModule,
    AuthModule,
    CustomersModule,
    VehiclesModule,
    ServicesModule,
    AppointmentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
