import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // 👈 引入
import { TransformInterceptor } from './common/transform.interceptor'; // 👈 引入
import { HttpExceptionFilter } from './common/http-exception.filter'; // 👈 引入
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors();

  // 👇 核心代码：开启全局验证管道
  app.useGlobalPipes(new ValidationPipe({
    // whitelist: true, // 建议开启：如果前端传了多余的字段（比如 password），自动过滤掉，防止黑客乱传参
  }));
  app.useGlobalInterceptors(new TransformInterceptor()); // 👈 全局拦截器
  app.useGlobalFilters(new HttpExceptionFilter()); // 👈 全局过滤器
  await app.listen(3000);
}
bootstrap();