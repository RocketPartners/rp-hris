import { DataSource } from 'typeorm';
import { config } from 'dotenv';

// Load environment variables
config();

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'rp_hris',
  entities: ['apps/api/src/app/**/*.entity.ts'],
  synchronize: false,
});

async function seedAssetTypes() {
  try {
    await AppDataSource.initialize();
    console.log('✅ Connected to database');

    const assetTypes = [
      {
        name: 'Laptop',
        prefix: 'LT',
        description: 'Portable computers and notebooks',
      },
      {
        name: 'Keyboard',
        prefix: 'KB',
        description: 'Keyboards and input devices',
      },
      {
        name: 'Mouse',
        prefix: 'MS',
        description: 'Computer mice and pointing devices',
      },
      {
        name: 'Adapter',
        prefix: 'AD',
        description: 'Cables, adapters, and connectors',
      },
      {
        name: 'Other',
        prefix: 'OT',
        description: 'Other equipment and accessories',
      },
    ];

    // Check if asset types already exist
    const existingCount = await AppDataSource.query(
      'SELECT COUNT(*) FROM asset_types'
    );

    if (parseInt(existingCount[0].count) > 0) {
      console.log('⚠️  Asset types already exist. Skipping...');
      await AppDataSource.destroy();
      return;
    }

    // Insert asset types
    for (const type of assetTypes) {
      await AppDataSource.query(
        `INSERT INTO asset_types (id, name, prefix, description) 
         VALUES (gen_random_uuid(), $1, $2, $3)`,
        [type.name, type.prefix, type.description]
      );
      console.log(`✅ Created asset type: ${type.name}`);
    }

    console.log('\n🎉 Successfully seeded asset types!');
    console.log('\nYou can now:');
    console.log('1. Refresh your browser at http://localhost:4200');
    console.log('2. Click "+ Add Asset"');
    console.log('3. Select an asset type from the dropdown');

    await AppDataSource.destroy();
  } catch (error) {
    console.error('❌ Error seeding asset types:', error);
    process.exit(1);
  }
}

seedAssetTypes();
