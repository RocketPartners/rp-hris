import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { AssetStatus } from '@rp-hris/types';
import { AssetTypeEntity } from './asset-type.entity';
import { AssignmentEntity } from './assignment.entity';

/**
 * Asset Entity
 * 
 * Represents physical assets like laptops, monitors, keyboards, etc.
 * This is the database table definition that TypeORM will create for us.
 */
@Entity('assets')
export class AssetEntity {
  // Primary key - UUID automatically generated
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Display ID like "AST-2024-0001" - must be unique
  @Column({ unique: true })
  assetId: string;

  // Barcode string (we'll generate this later)
  @Column({ unique: true })
  barcode: string;

  // Asset name - required field
  @Column()
  name: string;

  // Optional description
  @Column({ type: 'text', nullable: true })
  description?: string;

  // Foreign key to asset_types table
  @Column()
  assetTypeId: string;

  // Relationship: many assets belong to one asset type
  @ManyToOne(() => AssetTypeEntity, { eager: true })
  @JoinColumn({ name: 'assetTypeId' })
  assetType: AssetTypeEntity;

  // Optional manufacturer serial number
  @Column({ nullable: true })
  serialNumber?: string;

  // Optional purchase date
  @Column({ type: 'date', nullable: true })
  purchaseDate?: Date;

  // Optional purchase price
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  purchasePrice?: number;

  // Current status - uses our enum
  @Column({
    type: 'enum',
    enum: AssetStatus,
    default: AssetStatus.AVAILABLE,
  })
  status: AssetStatus;

  // Relationship: one asset can have many assignments over time
  @OneToMany(() => AssignmentEntity, (assignment) => assignment.asset)
  assignments: AssignmentEntity[];

  // Timestamps - automatically managed by TypeORM
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
