import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { AssetService } from './asset.service';
import { CreateAssetDto, UpdateAssetDto, AssetStatus } from '@rp-hris/types';

/**
 * Asset Controller
 * 
 * Defines the API endpoints for asset management.
 * All routes here will be prefixed with /api/assets
 */
@Controller('assets')
export class AssetController {
  constructor(private readonly assetService: AssetService) {}

  /**
   * POST /api/assets
   * Create a new asset
   */
  @Post()
  create(@Body() createAssetDto: CreateAssetDto) {
    return this.assetService.create(createAssetDto);
  }

  /**
   * GET /api/assets
   * Get all assets, optionally filter by status
   * Example: /api/assets?status=AVAILABLE
   */
  @Get()
  findAll(@Query('status') status?: AssetStatus) {
    return this.assetService.findAll(status);
  }

  /**
   * GET /api/assets/statistics
   * Get asset statistics (dashboard data)
   */
  @Get('statistics')
  getStatistics() {
    return this.assetService.getStatistics();
  }

  /**
   * GET /api/assets/barcode/:barcode
   * Look up an asset by barcode (for scanner feature)
   */
  @Get('barcode/:barcode')
  findByBarcode(@Param('barcode') barcode: string) {
    return this.assetService.findByBarcode(barcode);
  }

  /**
   * GET /api/assets/:id
   * Get a single asset by ID
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assetService.findOne(id);
  }

  /**
   * PATCH /api/assets/:id
   * Update an asset
   */
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {
    return this.assetService.update(id, updateAssetDto);
  }

  /**
   * DELETE /api/assets/:id
   * Delete (retire) an asset
   */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assetService.remove(id);
  }
}
