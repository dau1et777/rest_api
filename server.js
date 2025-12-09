const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Контейнер данных - массив объектов постов
let posts = [
  {
    id: 1,
    title: 'Первый пост',
    content: 'Содержание первого поста',
    author: 'Автор 1'
  },
  {
    id: 2,
    title: 'Второй пост',
    content: 'Содержание второго поста',
    author: 'Автор 2'
  }
];

// Генератор ID для новых постов
let nextId = 3;

/**
 * POST /posts - Добавление нового поста
 */
app.post('/posts', (req, res) => {
  try {
    const { title, content, author } = req.body;

    // Валидация
    if (!title || !content || !author) {
      return res.status(400).json({
        error: 'Обязательны поля: title, content, author'
      });
    }

    const newPost = {
      id: nextId++,
      title,
      content,
      author
    };

    posts.push(newPost);

    res.status(201).json({
      message: 'Пост успешно создан',
      post: newPost
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при создании поста',
      details: error.message
    });
  }
});

/**
 * GET /posts - Получение всех постов
 */
app.get('/posts', (req, res) => {
  try {
    res.status(200).json({
      message: 'Все посты',
      count: posts.length,
      posts
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при получении постов',
      details: error.message
    });
  }
});

/**
 * GET /posts/:id - Получение одного поста по ID
 */
app.get('/posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
      return res.status(404).json({
        error: 'Пост не найден'
      });
    }

    res.status(200).json({
      message: 'Пост найден',
      post
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при получении поста',
      details: error.message
    });
  }
});

/**
 * PUT /posts/:id - Полное обновление поста
 */
app.put('/posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, content, author } = req.body;

    const post = posts.find(p => p.id === id);

    if (!post) {
      return res.status(404).json({
        error: 'Пост не найден'
      });
    }

    // Валидация
    if (!title || !content || !author) {
      return res.status(400).json({
        error: 'Обязательны все поля: title, content, author'
      });
    }

    // Обновление поста
    post.title = title;
    post.content = content;
    post.author = author;

    res.status(200).json({
      message: 'Пост успешно обновлен',
      post
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при обновлении поста',
      details: error.message
    });
  }
});

/**
 * PATCH /posts/:id - Частичное обновление поста
 */
app.patch('/posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;

    const post = posts.find(p => p.id === id);

    if (!post) {
      return res.status(404).json({
        error: 'Пост не найден'
      });
    }

    // Обновление только переданных полей
    if (updates.title) post.title = updates.title;
    if (updates.content) post.content = updates.content;
    if (updates.author) post.author = updates.author;

    res.status(200).json({
      message: 'Пост успешно обновлен',
      post
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при обновлении поста',
      details: error.message
    });
  }
});

/**
 * DELETE /posts/:id - Удаление поста
 */
app.delete('/posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const postIndex = posts.findIndex(p => p.id === id);

    if (postIndex === -1) {
      return res.status(404).json({
        error: 'Пост не найден'
      });
    }

    const deletedPost = posts.splice(postIndex, 1);

    res.status(200).json({
      message: 'Пост успешно удален',
      post: deletedPost[0]
    });
  } catch (error) {
    res.status(500).json({
      error: 'Ошибка при удалении поста',
      details: error.message
    });
  }
});

// Обработка 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Эндпоинт не найден'
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`REST API запущен на http://localhost:${PORT}`);
  console.log('Доступные эндпоинты:');
  console.log(`  POST   /posts       - Создание нового поста`);
  console.log(`  GET    /posts       - Получение всех постов`);
  console.log(`  GET    /posts/:id   - Получение поста по ID`);
  console.log(`  PUT    /posts/:id   - Полное обновление поста`);
  console.log(`  PATCH  /posts/:id   - Частичное обновление поста`);
  console.log(`  DELETE /posts/:id   - Удаление поста`);
});

module.exports = app;
