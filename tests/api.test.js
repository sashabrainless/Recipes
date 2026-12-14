import { beforeEach, describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';

let app;
beforeEach(() => { app = createApp(); });

describe('Recipes API', () => {
  it('returns empty list initially', async () => {
    const res = await request(app).get('/api/recipes').expect(200);
    expect(res.body).toEqual([]);
  });

  it('creates a recipe and lists it', async () => {
    const res = await request(app)
      .post('/api/recipes')
      .send({ title: 'Омлет', minutes: 15 })
      .expect(201);

    expect(res.body).toEqual({
      id: 1,
      title: 'Омлет',
      minutes: 15,
      cooked: false
    });

    const list = await request(app).get('/api/recipes').expect(200);
    expect(list.body).toEqual([res.body]);
  });

  it('rejects invalid minutes outside 1..240', async () => {
    await request(app)
      .post('/api/recipes')
      .send({ title: 'Плов', minutes: 241 })
      .expect(400);

    await request(app)
      .post('/api/recipes')
      .send({ title: 'Плов', minutes: 0 })
      .expect(400);
  });

  it('rejects non-number or non-finite minutes', async () => {
    await request(app)
      .post('/api/recipes')
      .send({ title: 'Плов', minutes: '20' })
      .expect(400);

    await request(app)
      .post('/api/recipes')
      .send({ title: 'Плов', minutes: null })
      .expect(400);
  });

  it('marks recipe as cooked via PATCH', async () => {
    const created = await request(app)
      .post('/api/recipes')
      .send({ title: 'Гречка', minutes: 25 })
      .expect(201);

    const updated = await request(app)
      .patch(`/api/recipes/${created.body.id}`)
      .send({ cooked: true })
      .expect(200);

    expect(updated.body.cooked).toBe(true);
  });

  it('returns 404 for missing recipe and 400 for invalid cooked flag', async () => {
    await request(app)
      .patch('/api/recipes/999')
      .send({ cooked: true })
      .expect(404);

    const created = await request(app)
      .post('/api/recipes')
      .send({ title: 'Салат', minutes: 10 })
      .expect(201);

    await request(app)
      .patch(`/api/recipes/${created.body.id}`)
      .send({ cooked: false })
      .expect(400);
  });
});