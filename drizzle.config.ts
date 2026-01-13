// server/drizzle.config.ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/drizzle/schema.ts', // 告诉它表结构在哪
  out: './drizzle',                  // 生成的迁移文件放哪
  dialect: 'sqlite',                 // 数据库类型
  dbCredentials: {
    url: 'db.sqlite',                // 数据库文件名
  },
});