import request from 'supertest';
import { spawn } from 'child_process';
import path from 'path';
import http from 'http';

// naive boot of server for test; in a real project we'd export app
let serverProcess: any;
let baseUrl = 'http://localhost:4000';

beforeAll((done) => {
  serverProcess = spawn('node', ['dist/server.js'], {
    env: { ...process.env, PORT: '4000' },
    cwd: path.resolve(__dirname, '..'),
    stdio: 'inherit',
  });
  // wait a bit for server to start
  setTimeout(() => done(), 1500);
});

afterAll(() => {
  try {
    serverProcess.kill();
  } catch {}
});

describe('GET /api/pets', () => {
  it('returns list of pets', async () => {
    const res = await request(baseUrl).get('/api/pets');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
