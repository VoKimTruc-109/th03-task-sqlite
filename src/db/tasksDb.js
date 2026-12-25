
import * as SQLite from 'expo-sqlite';

// Tên cơ sở dữ liệu lưu trên thiết bị
const DATABASE_NAME = 'tasks.db';

let db = null;

// Khởi tạo cơ sở dữ liệu và tạo bảng tasks
export const initDatabase = async () => {
  try {
    if (!db) {
      db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    }

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);

    console.log('SQLite database initialized successfully');

    return db;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

// Lấy kết nối cơ sở dữ liệu
const getDatabase = async () => {
  if (!db) {
    await initDatabase();
  }

  return db;
};

// Lấy toàn bộ công việc
export const loadTasks = async () => {
  const database = await getDatabase();

  return await database.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
};

// Thêm công việc
export const insertTask = async (title) => {
  const database = await getDatabase();

  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống');
  }

  const createdAt = new Date().toISOString();

  const result = await database.runAsync(
    'INSERT INTO tasks (title, completed, created_at) VALUES (?, ?, ?)',
    cleanTitle,
    0,
    createdAt
  );

  return result.lastInsertRowId;
};

// Sửa công việc
export const updateTask = async (id, title) => {
  const database = await getDatabase();

  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống');
  }

  return await database.runAsync(
    'UPDATE tasks SET title = ? WHERE id = ?',
    cleanTitle,
    id
  );
};

// Đánh dấu hoàn thành hoặc chưa hoàn thành
export const toggleTask = async (id, completed) => {
  const database = await getDatabase();

  return await database.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    completed ? 1 : 0,
    id
  );
};

// Xóa công việc
export const deleteTask = async (id) => {
  const database = await getDatabase();

  return await database.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    id
  );
};

// Tìm kiếm công việc theo tên
export const searchTasks = async (keyword) => {
  const database = await getDatabase();

  return await database.getAllAsync(
    'SELECT * FROM tasks WHERE title LIKE ? ORDER BY id DESC',
    `%${keyword.trim()}%`
  );
};
