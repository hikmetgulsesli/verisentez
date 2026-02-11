import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

test('docker-compose.yml exists', () => {
  const dockerComposePath = path.join(rootDir, 'docker-compose.yml');
  assert.ok(fs.existsSync(dockerComposePath), 'docker-compose.yml should exist');
});

test('docker-compose.yml defines backend service', () => {
  const dockerComposePath = path.join(rootDir, 'docker-compose.yml');
  const dockerComposeContent = fs.readFileSync(dockerComposePath, 'utf-8');
  
  assert.ok(dockerComposeContent.includes('backend:'), 'should define backend service');
  assert.ok(dockerComposeContent.includes('3001:3001'), 'backend should expose port 3001');
});

test('docker-compose.yml defines frontend service', () => {
  const dockerComposePath = path.join(rootDir, 'docker-compose.yml');
  const dockerComposeContent = fs.readFileSync(dockerComposePath, 'utf-8');
  
  assert.ok(dockerComposeContent.includes('frontend:'), 'should define frontend service');
  assert.ok(dockerComposeContent.includes('5173:5173'), 'frontend should expose port 5173');
});

test('backend directory structure exists', () => {
  assert.ok(fs.existsSync(path.join(rootDir, 'backend')), 'backend directory should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'backend', 'package.json')), 'backend package.json should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'backend', 'Dockerfile')), 'backend Dockerfile should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'backend', 'src', 'server.js')), 'backend server.js should exist');
});

test('frontend directory structure exists', () => {
  assert.ok(fs.existsSync(path.join(rootDir, 'frontend')), 'frontend directory should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'frontend', 'package.json')), 'frontend package.json should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'frontend', 'Dockerfile')), 'frontend Dockerfile should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'frontend', 'index.html')), 'frontend index.html should exist');
  assert.ok(fs.existsSync(path.join(rootDir, 'frontend', 'src', 'main.jsx')), 'frontend main.jsx should exist');
});
