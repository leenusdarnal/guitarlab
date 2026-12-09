import assert from 'node:assert/strict';
import test from 'node:test';

import { createChunkModuleReport } from './build-chunk-module-report.mjs';

test('attributes emitted chunks to their source modules and sorts by rendered bytes', () => {
  const report = createChunkModuleReport({
    'small.js': {
      type: 'chunk',
      fileName: 'chunks/small.js',
      name: 'small',
      isEntry: false,
      isDynamicEntry: false,
      imports: [],
      dynamicImports: [],
      modules: {
        '/workspace/guitarlab/src/lib/small.ts': {
          renderedLength: 120,
          originalLength: 180
        }
      }
    },
    'large.js': {
      type: 'chunk',
      fileName: 'chunks/large.js',
      name: 'large',
      isEntry: true,
      isDynamicEntry: false,
      imports: ['chunks/small.js'],
      dynamicImports: [],
      modules: {
        '/workspace/guitarlab/node_modules/example/index.js': {
          renderedLength: 900,
          originalLength: 1200
        },
        '/workspace/guitarlab/src/routes/+layout.svelte': {
          renderedLength: 300,
          originalLength: 500
        }
      }
    },
    'style.css': {
      type: 'asset',
      fileName: 'assets/style.css',
      source: 'body{}'
    }
  }, '/workspace/guitarlab');

  assert.deepEqual(report.chunks.map((chunk) => chunk.file), [
    'chunks/large.js',
    'chunks/small.js'
  ]);
  assert.equal(report.chunks[0].renderedBytes, 1200);
  assert.equal(report.chunks[0].originalBytes, 1700);
  assert.deepEqual(report.chunks[0].modules, [
    {
      id: 'node_modules/example/index.js',
      renderedBytes: 900,
      originalBytes: 1200
    },
    {
      id: 'src/routes/+layout.svelte',
      renderedBytes: 300,
      originalBytes: 500
    }
  ]);
});

test('preserves virtual and external module identifiers', () => {
  const report = createChunkModuleReport({
    'virtual.js': {
      type: 'chunk',
      fileName: 'chunks/virtual.js',
      name: 'virtual',
      isEntry: false,
      isDynamicEntry: false,
      imports: [],
      dynamicImports: [],
      modules: {
        '\\0virtual:generated': { renderedLength: 12, originalLength: 12 },
        '/outside/shared.js': { renderedLength: 8, originalLength: 8 }
      }
    }
  }, '/workspace/guitarlab');

  assert.equal(report.chunks[0].modules[0].id, '\\0virtual:generated');
  assert.equal(report.chunks[0].modules[1].id, '/outside/shared.js');
});
