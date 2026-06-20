const request = require('supertest');
const express = require('express');
const authRoutes = require('../routes/authRoutes');
const taskRoutes = require('../routes/taskRoutes');

// Mock db
jest.mock('../config/db', () => ({
    query: jest.fn()
}));

const db = require('../config/db');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

describe('API Endpoints', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('POST /auth/register should fail if no username/password', async () => {
        const res = await request(app).post('/auth/register').send({});
        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('message', 'Username and password are required');
    });

    test('GET /tasks should return 403 if no token', async () => {
        const res = await request(app).get('/tasks');
        expect(res.statusCode).toEqual(403);
    });

    test('GET /tasks should return 401 if invalid token', async () => {
        const res = await request(app).get('/tasks').set('Authorization', 'Bearer invalid_token');
        expect(res.statusCode).toEqual(401);
    });
});
