import express from 'express';
import { normalizeMinutes, normalizeTitle } from './validation.js';

export function createApp() {
  const app = express();
  const recipes = [];
  let nextId = 1;

  app.use(express.json());
  app.use(express.static('public'));

  app.get('/api/recipes', (req, res) => {
    res.status(200).json(recipes);
  });

  app.post('/api/recipes', (req, res) => {
    const title = normalizeTitle(req.body?.title);
    if (!title) {
      return res.status(400).json({ error: 'invalid_title' });
    }

    const minutes = normalizeMinutes(req.body?.minutes);
    if (minutes === null) {
      return res.status(400).json({ error: 'invalid_minutes' });
    }

    const recipe = {
      id: nextId++,
      title,
      minutes,
      cooked: false
    };
    recipes.push(recipe);
    res.status(201).json(recipe);
  });

  app.patch('/api/recipes/:id', (req, res) => {
    const recipe = recipes.find(item => String(item.id) === req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: 'not_found' });
    }
    if (req.body?.cooked !== true) {
      return res.status(400).json({ error: 'invalid_cooked' });
    }
    recipe.cooked = true;
    res.status(200).json(recipe);
  });

  return app;
}