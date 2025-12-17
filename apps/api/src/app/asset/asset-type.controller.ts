import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AssetTypeService } from './asset-type.service';
import { CreateAssetTypeDto } from '@rp-hris/types';

/**
 * Asset Type Controller
 * 
 * API endpoints for managing asset categories
 */
@Controller('asset-types')
export class AssetTypeController {
  constructor(private readonly assetTypeService: AssetTypeService) {}

  /**
   * POST /api/asset-types
   * Create a new asset type
   */
  @Post()
  create(@Body() createAssetTypeDto: CreateAssetTypeDto) {
    return this.assetTypeService.create(createAssetTypeDto);
  }

  /**
   * GET /api/asset-types
   * Get all asset types
   */
  @Get()
  findAll() {
    return this.assetTypeService.findAll();
  }

  /**
   * GET /api/asset-types/:id
   * Get a single asset type
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.assetTypeService.findOne(id);
  }

  /**
   * PATCH /api/asset-types/:id
   * Update an asset type
   */
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateAssetTypeDto>) {
    return this.assetTypeService.update(id, updateData);
  }

  /**
   * DELETE /api/asset-types/:id
   * Delete an asset type
   */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.assetTypeService.remove(id);
  }
}
