/**
 * Seed Script - Add Test Data
 * 
 * This script adds sample asset types and assets to your database
 * Run it with: npx ts-node apps/api/src/scripts/seed-assets.ts
 */

import { DataSource } from 'typeorm';
import { AssetEntity } from '../app/asset/asset.entity';
import { AssetTypeEntity } from '../app/asset/asset-type.entity';
import { AssetStatus } from '@rp-hris/types';

async function seed() {
  // Create database connection
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env['DB_HOST'] || 'localhost',
    port: parseInt(process.env['DB_PORT'] || '5432'),
    username: process.env['DB_USERNAME'] || 'postgres',
    password: process.env['DB_PASSWORD'] || 'postgres',
    database: process.env['DB_DATABASE'] || 'rp_hris',
    entities: [AssetEntity, AssetTypeEntity],
  });

  await dataSource.initialize();
  console.log('✅ Connected to database');

  const assetTypeRepo = dataSource.getRepository(AssetTypeEntity);
  const assetRepo = dataSource.getRepository(AssetEntity);

  // Create Asset Types
  console.log('\n📦 Creating asset types...');
  
  const laptop = await assetTypeRepo.save({
    name: 'Laptop',
    prefix: 'LT',
    description: 'Portable computers for work',
  });
  console.log('  ✓ Created: Laptop');

  const monitor = await assetTypeRepo.save({
    name: 'Monitor',
    prefix: 'MON',
    description: 'External displays',
  });
  console.log('  ✓ Created: Monitor');

  const keyboard = await assetTypeRepo.save({
    name: 'Keyboard',
    prefix: 'KB',
    description: 'Input devices',
  });
  console.log('  ✓ Created: Keyboard');

  const mouse = await assetTypeRepo.save({
    name: 'Mouse',
    prefix: 'MS',
    description: 'Pointing devices',
  });
  console.log('  ✓ Created: Mouse');

  // Helper function to generate asset IDs
  async function getNextAssetId(): Promise<string> {
    const year = new Date().getFullYear();
    const lastAsset = await assetRepo
      .createQueryBuilder('asset')
      .where('asset.assetId LIKE :pattern', { pattern: `AST-${year}-%` })
      .orderBy('asset.assetId', 'DESC')
      .getOne();

    let sequence = 1;
    if (lastAsset) {
      const lastSequence = parseInt(lastAsset.assetId.split('-')[2]);
      sequence = lastSequence + 1;
    }

    return `AST-${year}-${sequence.toString().padStart(4, '0')}`;
  }

  // Create Sample Assets
  console.log('\n💻 Creating sample assets...');

  // Laptops
  const assets = [
    {
      name: 'MacBook Pro 14-inch M3',
      description: 'M3 Pro, 18GB RAM, 512GB SSD, Space Black',
      assetTypeId: laptop.id,
      serialNumber: 'MBP-2024-001',
      purchaseDate: new Date('2024-01-15'),
      purchasePrice: 2499.99,
      status: AssetStatus.AVAILABLE,
    },
    {
      name: 'MacBook Pro 16-inch M3 Max',
      description: 'M3 Max, 36GB RAM, 1TB SSD, Silver',
      assetTypeId: laptop.id,
      serialNumber: 'MBP-2024-002',
      purchaseDate: new Date('2024-02-01'),
      purchasePrice: 3499.99,
      status: AssetStatus.AVAILABLE,
    },
    {
      name: 'Dell XPS 15',
      description: 'Intel i7, 32GB RAM, 1TB SSD',
      assetTypeId: laptop.id,
      serialNumber: 'DELL-2024-001',
      purchaseDate: new Date('2024-01-20'),
      purchasePrice: 1899.99,
      status: AssetStatus.ASSIGNED,
    },

    // Monitors
    {
      name: 'Dell UltraSharp 27" 4K',
      description: 'U2723DE, USB-C, 4K IPS',
      assetTypeId: monitor.id,
      serialNumber: 'MON-2024-001',
      purchaseDate: new Date('2024-03-10'),
      purchasePrice: 649.99,
      status: AssetStatus.AVAILABLE,
    },
    {
      name: 'LG UltraWide 34"',
      description: '34WN80C-B, Curved, 5K2K',
      assetTypeId: monitor.id,
      serialNumber: 'MON-2024-002',
      purchaseDate: new Date('2024-03-12'),
      purchasePrice: 799.99,
      status: AssetStatus.AVAILABLE,
    },

    // Keyboards
    {
      name: 'Apple Magic Keyboard',
      description: 'Wireless, Space Gray',
      assetTypeId: keyboard.id,
      serialNumber: 'KB-2024-001',
      purchaseDate: new Date('2024-01-25'),
      purchasePrice: 99.99,
      status: AssetStatus.AVAILABLE,
    },
    {
      name: 'Logitech MX Keys',
      description: 'Wireless, Backlit, Multi-device',
      assetTypeId: keyboard.id,
      serialNumber: 'KB-2024-002',
      purchaseDate: new Date('2024-02-05'),
      purchasePrice: 119.99,
      status: AssetStatus.ASSIGNED,
    },

    // Mice
    {
      name: 'Logitech MX Master 3S',
      description: 'Wireless, Ergonomic, 8K DPI',
      assetTypeId: mouse.id,
      serialNumber: 'MS-2024-001',
      purchaseDate: new Date('2024-01-28'),
      purchasePrice: 99.99,
      status: AssetStatus.AVAILABLE,
    },
    {
      name: 'Apple Magic Mouse',
      description: 'Wireless, Multi-touch Surface',
      assetTypeId: mouse.id,
      serialNumber: 'MS-2024-002',
      purchaseDate: new Date('2024-02-10'),
      purchasePrice: 79.99,
      status: AssetStatus.MAINTENANCE,
    },
  ];

  for (const assetData of assets) {
    const assetId = await getNextAssetId();
    await assetRepo.save({
      ...assetData,
      assetId,
      barcode: assetId,
    });
    console.log(`  ✓ Created: ${assetData.name} (${assetId})`);
  }

  console.log('\n✨ Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`  - Asset Types: ${await assetTypeRepo.count()}`);
  console.log(`  - Assets: ${await assetRepo.count()}`);
  console.log(`  - Available: ${await assetRepo.count({ where: { status: AssetStatus.AVAILABLE } })}`);
  console.log(`  - Assigned: ${await assetRepo.count({ where: { status: AssetStatus.ASSIGNED } })}`);
  console.log(`  - Maintenance: ${await assetRepo.count({ where: { status: AssetStatus.MAINTENANCE } })}`);

  await dataSource.destroy();
}

seed()
  .then(() => {
    console.log('\n✅ Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Error:', error);
    process.exit(1);
  });
