import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Asset, AssetStatus } from '@rp-hris/types';
import { assetService } from '../../services/asset.service';

export function AssetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadAsset();
    }
  }, [id]);

  const loadAsset = async () => {
    try {
      setLoading(true);
      const data = await assetService.getAsset(id!);
      setAsset(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load asset');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to retire this asset?')) return;
    
    try {
      await assetService.deleteAsset(id!);
      navigate('/assets');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete asset');
    }
  };

  const getStatusColor = (status: AssetStatus) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-green-100 text-green-800';
      case 'ASSIGNED':
        return 'bg-blue-100 text-blue-800';
      case 'MAINTENANCE':
        return 'bg-yellow-100 text-yellow-800';
      case 'RETIRED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading asset...</div>
      </div>
    );
  }

  if (error || !asset) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error || 'Asset not found'}
        </div>
        <Link to="/assets" className="text-blue-600 hover:underline mt-4 inline-block">
          ← Back to Assets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link to="/assets" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Assets
        </Link>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{asset.name}</h1>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-gray-600">{asset.assetId}</span>
              <span
                className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(
                  asset.status
                )}`}
              >
                {asset.status}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/assets/${asset.id}/edit`}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Edit
            </Link>
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
            >
              Retire
            </button>
          </div>
        </div>
      </div>

      {/* Details Card */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="grid grid-cols-2 divide-x">
          {/* Basic Information */}
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">Asset ID</dt>
                <dd className="text-sm text-gray-900 mt-1">{asset.assetId}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Barcode</dt>
                <dd className="text-sm text-gray-900 mt-1 font-mono">{asset.barcode}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Asset Type</dt>
                <dd className="text-sm text-gray-900 mt-1">
                  {asset.assetType?.name || 'N/A'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Status</dt>
                <dd className="text-sm text-gray-900 mt-1">{asset.status}</dd>
              </div>
            </dl>
          </div>

          {/* Purchase Information */}
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Purchase Information</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">Serial Number</dt>
                <dd className="text-sm text-gray-900 mt-1 font-mono">
                  {asset.serialNumber || 'N/A'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Purchase Date</dt>
                <dd className="text-sm text-gray-900 mt-1">{formatDate(asset.purchaseDate)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Purchase Price</dt>
                <dd className="text-sm text-gray-900 mt-1">{formatCurrency(asset.purchasePrice)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Description */}
        {asset.description && (
          <div className="border-t p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
            <p className="text-gray-700">{asset.description}</p>
          </div>
        )}

        {/* Timestamps */}
        <div className="border-t p-6 bg-gray-50">
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">Created:</span> {formatDate(asset.createdAt)}
            </div>
            <div>
              <span className="font-medium">Last Updated:</span> {formatDate(asset.updatedAt)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
