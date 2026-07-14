import { INITIAL_JERSEYS } from '../data/jerseys';
import * as fs from 'fs';
import * as path from 'path';

function generate() {
  let sql = `-- Supabase SQL Migration Script for National Team Jerseys Database
-- This script creates the jerseys table, configures RLS (Row Level Security) for public reads,
-- and seeds the initial dataset of 20 authentic/stadium jerseys.

CREATE TABLE IF NOT EXISTS jerseys (
  id TEXT PRIMARY KEY,
  country TEXT NOT NULL,
  code TEXT NOT NULL,
  flag_emoji TEXT NOT NULL,
  brand TEXT NOT NULL,
  gender TEXT NOT NULL,
  badge TEXT,
  edition TEXT NOT NULL,
  sub_category_title TEXT,
  confederation TEXT NOT NULL,
  image_url TEXT NOT NULL,
  description TEXT NOT NULL,
  size_prices JSONB NOT NULL,
  sizes TEXT[] NOT NULL,
  popular_player JSONB,
  material TEXT NOT NULL,
  is_authentic BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security to protect data from unauthorized writes while allowing open reads
ALTER TABLE jerseys ENABLE ROW LEVEL SECURITY;

-- Create policy to allow open read-only access for all public visitors
DROP POLICY IF EXISTS "Allow public read access" ON jerseys;
CREATE POLICY "Allow public read access" ON jerseys
  FOR SELECT TO public USING (true);

-- Clear existing data if any to avoid unique constraint violations on re-runs
TRUNCATE TABLE jerseys CASCADE;

-- Insert the product entries
INSERT INTO jerseys (
  id,
  country,
  code,
  flag_emoji,
  brand,
  gender,
  badge,
  edition,
  sub_category_title,
  confederation,
  image_url,
  description,
  size_prices,
  sizes,
  popular_player,
  material,
  is_authentic
) VALUES
`;

  const valuesList: string[] = [];

  for (const jersey of INITIAL_JERSEYS) {
    const safeStr = (val: string | undefined) => {
      if (!val) return 'NULL';
      return `'${val.replace(/'/g, "''")}'`;
    };

    const sizePricesJson = JSON.stringify(jersey.sizePrices);
    const popularPlayerJson = jersey.popularPlayer ? JSON.stringify(jersey.popularPlayer) : null;
    const sizesPgArray = `{${jersey.sizes.join(',')}}`;

    const row = `  (
    ${safeStr(jersey.id)},
    ${safeStr(jersey.country)},
    ${safeStr(jersey.code)},
    ${safeStr(jersey.flagEmoji)},
    ${safeStr(jersey.brand)},
    ${safeStr(jersey.gender)},
    ${safeStr(jersey.badge)},
    ${safeStr(jersey.edition)},
    ${safeStr(jersey.subCategoryTitle)},
    ${safeStr(jersey.confederation)},
    ${safeStr(jersey.imageUrl)},
    ${safeStr(jersey.description)},
    '${sizePricesJson.replace(/'/g, "''")}'::jsonb,
    '${sizesPgArray}'::text[],
    ${popularPlayerJson ? `'${popularPlayerJson.replace(/'/g, "''")}'::jsonb` : 'NULL'},
    ${safeStr(jersey.material)},
    ${jersey.isAuthentic}
  )`;
    valuesList.push(row);
  }

  sql += valuesList.join(',\n') + ';\n';

  fs.writeFileSync(path.join(process.cwd(), 'migration.sql'), sql, 'utf8');
  console.log('Successfully generated migration.sql at workspace root!');
}

generate();
