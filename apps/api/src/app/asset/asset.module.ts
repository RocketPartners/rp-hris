import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetEntity } from './asset.entity';
import { AssetTypeEntity } from './asset-type.entity';
import { AssignmentEntity } from './assignment.entity';
import { AssetService } from './asset.service';
import { AssetController } from './asset.controller';
import { AssetTypeService } from './asset-type.service';
import { AssetTypeController } from './asset-type.controller';

/**
 * Asset Module
 * 
 * This module bundles all asset-related components together.
 * It registers the entities with TypeORM and makes the services available.
 */
@Module({
  imports: [
    // Register our entities with TypeORM
    TypeOrmModule.forFeature([
      AssetEntity,
      AssetTypeEntity,
      AssignmentEntity,
    ]),
  ],
  controllers: [
    AssetController,
    AssetTypeController,
  ],
  providers: [
    AssetService,
    AssetTypeService,
  ],
  exports: [
    AssetService,
    AssetTypeService,
  ],
})
export class AssetModule {}
