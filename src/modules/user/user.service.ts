import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { DB_TOKEN } from '../../drizzle/drizzle.module'; // 引入 token
import { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import { users } from '../../drizzle/schema'; // 引入表定义
import * as schema from '../../drizzle/schema';
import { CreateUserDto } from './dto/create-user.dto';
import { eq } from 'drizzle-orm';
import { UpdateUserDto } from './dto/update-user.dto';
// 定义类型方便提示
type DrizzleDb = BetterSQLite3Database<typeof schema>;

@Injectable()
export class UserService {
  // 1. 注入 Drizzle
  constructor(@Inject(DB_TOKEN) private db: DrizzleDb) {}

  // 2. 查：使用 select().from()
  getUsers() {
    return this.db.select().from(users).all();
  }

  // 3. 增：使用 insert().values()
  addUser(createUserDto: CreateUserDto) {
    // 插入并返回插入的那一行数据 (returning)
    const result = this.db
      .insert(users)
      .values(createUserDto)
      .returning()
      .get(); // .get() 表示拿第一条

    return `成功添加用户：${result.name}，ID 为 ${result.id}`;
  }
  deleteUser(id: number) {
    const info = this.db.delete(users).where(eq(users.id, id)).run();
    if(info.changes === 0){
      throw new NotFoundException(`用户${id}不存在`);
    }
    return `成功删除用户：${id}个用户`;
  }
  updateUser(id: number, updateUserDto: UpdateUserDto) {
    const result = this.db
      .update(users)
      .set(updateUserDto)
      .where(eq(users.id, id))
      .returning()
      .get();
    
      if(!result){
        throw new NotFoundException(`用户${id}不存在`);
      }
    return `成功更新用户：${result.name}`;
  }
}