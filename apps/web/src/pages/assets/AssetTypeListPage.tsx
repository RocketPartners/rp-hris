import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AssetType } from '@rp-hris/types';
import { assetService } from '../../services/asset.service';

export function AssetTypeListPage() {
  const navigate = useNavigate();
  const [assetTypes, setAssetTypes] = useState<AssetType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    prefix: '',
    description: '',
  });

  useEffect(() => {
    loadAssetTypes();
  }, []);

  const loadAssetTypes = async () => {
    try {
      setLoading(true);
      const data = await assetService.getAssetTypes();
      setAssetTypes(data);
      setError(null);
    } catch (err) {
      setError('Failed to load asset types');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      setError('Asset type name is required');
      return;
    }

    try {
      setLoading(true);
      await assetService.createAssetType(formData);
      setFormData({ name: '', prefix: '', description: '' });
      setShowForm(false);
      await loadAssetTypes();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create asset type');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSetup = async () => {
    const defaultTypes = [
      { name: 'Laptop', prefix: 'LT', description: 'Portable computers and notebooks' },
      { name: 'Keyboard', prefix: 'KB', description: 'Keyboards and input devices' },
      { name: 'Mouse', prefix: 'MS', description: 'Computer mice and pointing devices' },
      { name: 'Adapter', prefix: 'AD', description: 'Cables, adapters, and connectors' },
      { name: 'Other', prefix: 'OT', description: 'Other equipment and accessories' },
    ];

    try {
      setLoading(true);
      for (const type of defaultTypes) {
        await assetService.createAssetType(type);
      }
      await loadAssetTypes();
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create default types');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Asset Types</h1>
        <p className="text-gray-600 mt-2">Manage asset categories</p>
      </div>

      {/* Quick Setup Button */}
      {assetTypes.length === 0 && !showForm && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            🚀 Quick Setup
          </h3>
          <p className="text-blue-700 mb-4">
            Get started quickly by adding 5 default asset types (Laptop, Keyboard, Mouse, Adapter, Other)
          </p>
          <button
            onClick={handleQuickSetup}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Creating...' : 'Add Default Types'}
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="ml-4 bg-white text-blue-600 px-6 py-2 rounded-md border border-blue-600 hover:bg-blue-50 transition"
          >
            Create Manually
          </button>
        </div>
      )}

      {/* Actions Bar */}
      <div className="bg-white rounded-lg shadow mb-6 p-4 flex justify-between items-center">
        <button
          onClick={() => navigate('/assets')}
          className="text-blue-600 hover:underline"
        >
          ← Back to Assets
        </button>
        {assetTypes.length > 0 && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            {showForm ? 'Cancel' : '+ Add Type'}
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Create Asset Type</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Laptop"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prefix
              </label>
              <input
                type="text"
                value={formData.prefix}
                onChange={(e) => setFormData({ ...formData, prefix: e.target.value })}
                placeholder="e.g., LT"
                maxLength={3}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-gray-500 mt-1">Optional 2-3 letter code</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="e.g., Portable computers and notebooks"
                rows={3}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition disabled:bg-gray-400"
              >
                {loading ? 'Creating...' : 'Create Type'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormData({ name: '', prefix: '', description: '' });
                }}
                className="flex-1 bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Prefix
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading && assetTypes.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : assetTypes.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                  No asset types found. Use Quick Setup or create manually.
                </td>
              </tr>
            ) : (
              assetTypes.map((type) => (
                <tr key={type.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{type.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-mono">{type.prefix || '-'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-700">{type.description || '-'}</div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
