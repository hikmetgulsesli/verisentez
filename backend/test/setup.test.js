import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

test('backend package.json exists and has required scripts', () => {
  const packagePath = path.join(process.cwd(), 'package.json');
  assert.ok(fs.existsSync(packagePath), 'package.json should exist');
  
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
  assert.ok(packageJson.scripts.dev, 'dev script should exist');
  assert.ok(packageJson.scripts.start, 'start script should exist');
  assert.ok(packageJson.dependencies.express, 'express dependency should exist');
});

test('backend server file exists', () => {
  const serverPath = path.join(process.cwd(), 'src', 'server.js');
  assert.ok(fs.existsSync(serverPath), 'server.js should exist');
});

test('backend Dockerfile exists', () => {
  const dockerfilePath = path.join(process.cwd(), 'Dockerfile');
  assert.ok(fs.existsSync(dockerfilePath), 'Dockerfile should exist');
  
  const dockerfile = fs.readFileSync(dockerfilePath, 'utf-8');
  assert.ok(dockerfile.includes('EXPOSE 3001'), 'Dockerfile should expose port 3001');
});
