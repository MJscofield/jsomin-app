// server/src/drizzle/schema.ts
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// 定义一张叫 'users' 的表
export const users = sqliteTable('users', {
  // id: 整数，主键，自动递增
  id: integer('id').primaryKey({ autoIncrement: true }),
  
  // name: 文本，非空
  name: text('name').notNull(),
  
  // age: 整数
  age: integer('age')
});