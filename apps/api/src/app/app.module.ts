import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AssetModule } from './asset/asset.module';
import { AssetEntity } from './asset/asset.entity';
import { AssetTypeEntity } from './asset/asset-type.entity';
import { AssignmentEntity } from './asset/assignment.entity';

@Module({
  imports: [
    // Load environment variables
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    // Database connection
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env['DB_HOST'] || 'localhost',
      port: parseInt(process.env['DB_PORT'] || '5432'),
      username: process.env['DB_USERNAME'] || 'postgres',
      password: process.env['DB_PASSWORD'] || 'postgres',
      database: process.env['DB_DATABASE'] || 'rp_hris',
      entities: [AssetEntity, AssetTypeEntity, AssignmentEntity], // Explicitly list entities
      synchronize: true, // WARNING: Only use in development! Auto-creates tables
      logging: true, // Shows SQL queries in console (helpful for learning)
    }),
    
    // Our feature modules
    AssetModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
