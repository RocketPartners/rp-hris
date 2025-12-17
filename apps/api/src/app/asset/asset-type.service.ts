import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetTypeEntity } from './asset-type.entity';
import { CreateAssetTypeDto } from '@rp-hris/types';

/**
 * Asset Type Service
 * 
 * Manages asset categories like "Laptop", "Monitor", etc.
 */
@Injectable()
export class AssetTypeService {
  constructor(
    @InjectRepository(AssetTypeEntity)
    private assetTypeRepository: Repository<AssetTypeEntity>,
  ) {}

  /**
   * Create a new asset type
   */
  async create(createAssetTypeDto: CreateAssetTypeDto): Promise<AssetTypeEntity> {
    // Check if a type with this name already exists
    const existing = await this.assetTypeRepository.findOne({
      where: { name: createAssetTypeDto.name },
    });

    if (existing) {
      throw new ConflictException(`Asset type "${createAssetTypeDto.name}" already exists`);
    }

    const assetType = this.assetTypeRepository.create(createAssetTypeDto);
    return this.assetTypeRepository.save(assetType);
  }

  /**
   * Get all asset types
   */
  async findAll(): Promise<AssetTypeEntity[]> {
    return this.assetTypeRepository.find({
      order: { name: 'ASC' },
    });
  }

  /**
   * Get a single asset type
   */
  async findOne(id: string): Promise<AssetTypeEntity> {
    const assetType = await this.assetTypeRepository.findOne({
      where: { id },
    });

    if (!assetType) {
      throw new NotFoundException(`Asset type with ID ${id} not found`);
    }

    return assetType;
  }

  /**
   * Update an asset type
   */
  async update(id: string, updateData: Partial<CreateAssetTypeDto>): Promise<AssetTypeEntity> {
    const assetType = await this.findOne(id);

    // If changing name, check for duplicates
    if (updateData.name && updateData.name !== assetType.name) {
      const existing = await this.assetTypeRepository.findOne({
        where: { name: updateData.name },
      });

      if (existing) {
        throw new ConflictException(`Asset type "${updateData.name}" already exists`);
      }
    }

    Object.assign(assetType, updateData);
    return this.assetTypeRepository.save(assetType);
  }

  /**
   * Delete an asset type
   */
  async remove(id: string): Promise<void> {
    const assetType = await this.findOne(id);
    await this.assetTypeRepository.remove(assetType);
  }
}
