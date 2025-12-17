import { Route, Routes, Link, useLocation } from 'react-router-dom';
import { AssetListPage, AssetFormPage, AssetDetailPage, AssetTypeListPage } from '../pages/assets';

export function App() {
  const location = useLocation();
  
  const isAssetPage = location.pathname.startsWith('/assets');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-xl font-bold text-gray-900">
                RP-HRIS
              </Link>
              <div className="flex space-x-4">
                <Link
                  to="/assets"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    isAssetPage
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Asset Management
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="max-w-7xl mx-auto px-4 py-16">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Welcome to RP-HRIS
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  Human Resources Information System
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <Link
                    to="/assets"
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
                  >
                    <div className="text-3xl mb-4">📦</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Asset Management
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Track and manage company equipment and assets
                    </p>
                  </Link>
                  
                  <div className="bg-gray-100 p-6 rounded-lg opacity-50">
                    <div className="text-3xl mb-4">👥</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Employee Directory
                    </h3>
                    <p className="text-gray-600 text-sm">Coming soon...</p>
                  </div>
                  
                  <div className="bg-gray-100 p-6 rounded-lg opacity-50">
                    <div className="text-3xl mb-4">📊</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Reports
                    </h3>
                    <p className="text-gray-600 text-sm">Coming soon...</p>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        {/* Asset Routes */}
        <Route path="/assets" element={<AssetListPage />} />
        <Route path="/assets/new" element={<AssetFormPage />} />
        <Route path="/assets/types" element={<AssetTypeListPage />} />
        <Route path="/assets/:id" element={<AssetDetailPage />} />
        <Route path="/assets/:id/edit" element={<AssetFormPage />} />
      </Routes>
    </div>
  );
}

export default App;
