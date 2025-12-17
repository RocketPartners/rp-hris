import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { AssetEntity } from './asset.entity';

/**
 * Assignment Entity
 * 
 * Tracks which employee has which asset.
 * We're creating this now for the database relationship, 
 * but we'll implement the full logic in Phase 4.
 */
@Entity('assignments')
export class AssignmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Foreign key to assets
  @Column()
  assetId: string;

  @ManyToOne(() => AssetEntity, (asset) => asset.assignments)
  @JoinColumn({ name: 'assetId' })
  asset: AssetEntity;

  // Foreign key to employees (we'll add Employee entity later)
  @Column()
  employeeId: string;

  // Who made this assignment
  @Column()
  assignedBy: string;

  // When the asset was assigned
  @CreateDateColumn()
  assignedAt: Date;

  // When the asset was returned (null if still assigned)
  @Column({ type: 'timestamp', nullable: true })
  returnedAt?: Date;

  // When employee acknowledged receipt
  @Column({ type: 'timestamp', nullable: true })
  acknowledgedAt?: Date;

  // Optional notes
  @Column({ type: 'text', nullable: true })
  notes?: string;
}
