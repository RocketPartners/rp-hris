import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetEntity } from './asset.entity';
import { AssetTypeEntity } from './asset-type.entity';
import { CreateAssetDto, UpdateAssetDto, AssetStatus } from '@rp-hris/types';

/**
 * Asset Service
 * 
 * Contains all the business logic for managing assets.
 * This is where we handle creating, reading, updating, and deleting assets.
 */
@Injectable()
export class AssetService {
  constructor(
    // Inject the repositories so we can query the database
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    
    @InjectRepository(AssetTypeEntity)
    private assetTypeRepository: Repository<AssetTypeEntity>,
  ) {}

  /**
   * Generate a unique asset ID like "AST-2024-0001"
   */
  async generateAssetId(): Promise<string> {
    const year = new Date().getFullYear();
    
    // Find the last asset created this year
    const lastAsset = await this.assetRepository
      .createQueryBuilder('asset')
      .where('asset.assetId LIKE :pattern', { pattern: `AST-${year}-%` })
      .orderBy('asset.assetId', 'DESC')
      .getOne();

    // If there's a previous asset, increment the sequence number
    let sequence = 1;
    if (lastAsset) {
      const lastSequence = parseInt(lastAsset.assetId.split('-')[2]);
      sequence = lastSequence + 1;
    }

    // Pad with zeros to make it 4 digits (0001, 0002, etc.)
    return `AST-${year}-${sequence.toString().padStart(4, '0')}`;
  }

  /**
   * Create a new asset
   */
  async create(createAssetDto: CreateAssetDto): Promise<AssetEntity> {
    // First, check if the asset type exists
    const assetType = await this.assetTypeRepository.findOne({
      where: { id: createAssetDto.assetTypeId },
    });

    if (!assetType) {
      throw new NotFoundException(`Asset type with ID ${createAssetDto.assetTypeId} not found`);
    }

    // Generate unique IDs
    const assetId = await this.generateAssetId();
    const barcode = assetId; // For now, barcode = asset ID (we'll enhance this in Phase 2)

    // Create the asset entity
    const asset = this.assetRepository.create({
      ...createAssetDto,
      assetId,
      barcode,
      status: AssetStatus.AVAILABLE, // New assets start as AVAILABLE
    });

    // Save to database
    return this.assetRepository.save(asset);
  }

  /**
   * Get all assets with optional filters
   */
  async findAll(status?: AssetStatus): Promise<AssetEntity[]> {
    const query = this.assetRepository
      .createQueryBuilder('asset')
      .leftJoinAndSelect('asset.assetType', 'assetType')
      .orderBy('asset.createdAt', 'DESC');

    // Filter by status if provided
    if (status) {
      query.where('asset.status = :status', { status });
    }

    return query.getMany();
  }

  /**
   * Get a single asset by ID
   */
  async findOne(id: string): Promise<AssetEntity> {
    const asset = await this.assetRepository.findOne({
      where: { id },
      relations: ['assetType'], // Include the asset type in the result
    });

    if (!asset) {
      throw new NotFoundException(`Asset with ID ${id} not found`);
    }

    return asset;
  }

  /**
   * Get asset by barcode (for scanner feature in Phase 9)
   */
  async findByBarcode(barcode: string): Promise<AssetEntity> {
    const asset = await this.assetRepository.findOne({
      where: { barcode },
      relations: ['assetType'],
    });

    if (!asset) {
      throw new NotFoundException(`Asset with barcode ${barcode} not found`);
    }

    return asset;
  }

  /**
   * Update an asset
   */
  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<AssetEntity> {
    const asset = await this.findOne(id);

    // If changing asset type, verify it exists
    if (updateAssetDto.assetTypeId) {
      const assetType = await this.assetTypeRepository.findOne({
        where: { id: updateAssetDto.assetTypeId },
      });

      if (!assetType) {
        throw new NotFoundException(`Asset type with ID ${updateAssetDto.assetTypeId} not found`);
      }
    }

    // Merge the updates
    Object.assign(asset, updateAssetDto);

    return this.assetRepository.save(asset);
  }

  /**
   * Delete an asset (soft delete - just change status to RETIRED)
   */
  async remove(id: string): Promise<void> {
    const asset = await this.findOne(id);

    // Check if asset is currently assigned
    if (asset.status === AssetStatus.ASSIGNED) {
      throw new ConflictException('Cannot delete an asset that is currently assigned');
    }

    // Soft delete by changing status to RETIRED
    asset.status = AssetStatus.RETIRED;
    await this.assetRepository.save(asset);
  }

  /**
   * Get asset statistics (for dashboard)
   */
  async getStatistics() {
    const [total, available, assigned, maintenance, retired] = await Promise.all([
      this.assetRepository.count(),
      this.assetRepository.count({ where: { status: AssetStatus.AVAILABLE } }),
      this.assetRepository.count({ where: { status: AssetStatus.ASSIGNED } }),
      this.assetRepository.count({ where: { status: AssetStatus.MAINTENANCE } }),
      this.assetRepository.count({ where: { status: AssetStatus.RETIRED } }),
    ]);

    return {
      total,
      available,
      assigned,
      maintenance,
      retired,
    };
  }
}
