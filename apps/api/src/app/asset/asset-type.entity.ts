import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { AssetEntity } from './asset.entity';

/**
 * Asset Type Entity
 * 
 * Categories for assets like "Laptop", "Monitor", "Keyboard", etc.
 * This helps organize assets into logical groups.
 */
@Entity('asset_types')
export class AssetTypeEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Type name like "Laptop", "Monitor"
  @Column({ unique: true })
  name: string;

  // Optional prefix for categorization (e.g., "LT" for laptops)
  @Column({ nullable: true })
  prefix?: string;

  // Optional description
  @Column({ type: 'text', nullable: true })
  description?: string;

  // Relationship: one asset type can have many assets
  @OneToMany(() => AssetEntity, (asset) => asset.assetType)
  assets: AssetEntity[];
}
