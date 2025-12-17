/**
 * Asset Management Types
 * 
 * These types are shared between frontend and backend
 */

// Asset status enum
export enum AssetStatus {
  AVAILABLE = 'AVAILABLE',
  ASSIGNED = 'ASSIGNED',
  MAINTENANCE = 'MAINTENANCE',
  RETIRED = 'RETIRED',
}

// Main Asset interface
export interface Asset {
  id: string;                    // UUID (internal database ID)
  assetId: string;               // Display ID like "AST-2024-0001"
  barcode: string;               // Code128 barcode string
  name: string;                  // e.g., "MacBook Pro 14-inch"
  description?: string;          // Optional description
  assetTypeId: string;           // Foreign key to asset_types
  assetType?: AssetType;         // Related asset type (populated in queries)
  serialNumber?: string;         // Manufacturer serial number
  purchaseDate?: string;         // ISO date string
  purchasePrice?: number;        // Price in local currency
  status: AssetStatus;           // Current status
  currentAssignment?: Assignment; // Current assignment (if ASSIGNED)
  createdAt: string;             // ISO date string
  updatedAt: string;             // ISO date string
}

// Asset Type (categories like "Laptop", "Monitor", etc.)
export interface AssetType {
  id: string;
  name: string;                  // e.g., "Laptop", "Monitor", "Keyboard"
  prefix?: string;               // Optional prefix for categorization
  description?: string;
}

// Assignment record
export interface Assignment {
  id: string;
  assetId: string;               // Foreign key to assets
  asset?: Asset;                 // Related asset (populated in queries)
  employeeId: string;            // Foreign key to employees
  employee?: any;                // TODO: Replace with Employee type when available
  assignedAt: string;            // ISO date string
  assignedBy: string;            // User ID who made the assignment
  returnedAt?: string;           // ISO date string (null if still assigned)
  acknowledgedAt?: string;       // ISO date string (when employee acknowledged)
  notes?: string;
}

// DTOs (Data Transfer Objects) for API requests

export interface CreateAssetDto {
  name: string;
  description?: string;
  assetTypeId: string;
  serialNumber?: string;
  purchaseDate?: string;
  purchasePrice?: number;
}

export interface UpdateAssetDto {
  name?: string;
  description?: string;
  assetTypeId?: string;
  serialNumber?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  status?: AssetStatus;
}

export interface CreateAssetTypeDto {
  name: string;
  prefix?: string;
  description?: string;
}

export interface AssignAssetDto {
  assetId: string;
  employeeId: string;
  notes?: string;
}

export interface BatchAssignDto {
  assignments: AssignAssetDto[];
}

export interface ReturnAssetDto {
  notes?: string;
}

// API Response types
export interface AssetListResponse {
  data: Asset[];
  total: number;
  page: number;
  limit: number;
}

export interface AssetTypeListResponse {
  data: AssetType[];
  total: number;
}
