// server/src/drizzle/drizzle.module.ts
import { Module, Global } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

export const DB_TOKEN = 'DRIZZLE_DB'; // 给这个服务起个名字，后面注入要用

@Global() // 标记为全局模块，这样别的地方直接用，不用重复导入
@Module({
  providers: [
    {
      provide: DB_TOKEN,
      useFactory: () => {
        // 1. 创建物理连接
        const sqlite = new Database('db.sqlite');
        // 2. 包装成 Drizzle 对象
        return drizzle(sqlite, { schema });
      },
    },
  ],
  exports: [DB_TOKEN], // 导出这个服务，允许别人使用
})
export class DrizzleModule {}