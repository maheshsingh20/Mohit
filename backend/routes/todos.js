const express = require('express');
const auth = require('../middleware/auth');
const Todo = require('../models/Todo');

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const todos = await Todo.find().populate('user', 'name email avatarUrl');
  res.json(todos);
});

router.get('/mine', async (req, res) => {
  const mine = await Todo.find({ user: req.user._id });
  res.json(mine);
});

router.post('/', async (req, res) => {
  const todo = await Todo.create({
    user: req.user._id,
    text: req.body.text,
    imageUrl: req.body.imageUrl,
  });
  res.json(todo);
});

router.put('/:id', async (req, res) => {
  const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
  if (!todo) return res.status(403).json({ error: 'Not yours' });

  todo.text = req.body.text ?? todo.text;
  todo.status = req.body.status ?? todo.status;
  if (req.body.imageUrl) todo.imageUrl = req.body.imageUrl;
  await todo.save();
  res.json(todo);
});

module.exports = router;
