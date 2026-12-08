import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/lib/server/instructor-review/schema.ts',
  out: './drizzle/instructor-review-migrations',
  dialect: 'sqlite',
  strict: true,
  verbose: true
});
