import { Asset, AssetType, CreateAssetDto, AssetStatus } from '@rp-hris/types';

const API_BASE_URL = 'http://localhost:3000/api';

export const assetService = {
  // Asset Types
  async getAssetTypes(): Promise<AssetType[]> {
    const response = await fetch(`${API_BASE_URL}/asset-types`);
    if (!response.ok) throw new Error('Failed to fetch asset types');
    return response.json();
  },

  async createAssetType(data: { name: string; prefix?: string; description?: string }): Promise<AssetType> {
    const response = await fetch(`${API_BASE_URL}/asset-types`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create asset type');
    return response.json();
  },

  // Assets
  async getAssets(status?: AssetStatus): Promise<Asset[]> {
    const url = status 
      ? `${API_BASE_URL}/assets?status=${status}`
      : `${API_BASE_URL}/assets`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch assets');
    return response.json();
  },

  async getAsset(id: string): Promise<Asset> {
    const response = await fetch(`${API_BASE_URL}/assets/${id}`);
    if (!response.ok) throw new Error('Failed to fetch asset');
    return response.json();
  },

  async createAsset(data: CreateAssetDto): Promise<Asset> {
    const response = await fetch(`${API_BASE_URL}/assets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to create asset');
    }
    return response.json();
  },

  async updateAsset(id: string, data: Partial<CreateAssetDto>): Promise<Asset> {
    const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update asset');
    return response.json();
  },

  async deleteAsset(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete asset');
  },

  async getStatistics(): Promise<{
    total: number;
    available: number;
    assigned: number;
    maintenance: number;
    retired: number;
  }> {
    const response = await fetch(`${API_BASE_URL}/assets/statistics`);
    if (!response.ok) throw new Error('Failed to fetch statistics');
    return response.json();
  },
};
