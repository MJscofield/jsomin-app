// server/src/common/http-exception.filter.ts
import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Response } from 'express';

// @Catch(HttpException) 意思就是：只要是 HTTP 相关的错误（404, 403, 500等），都归我管
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus(); // 获取状态码 (404, 400, 500...)
    const exceptionResponse = exception.getResponse(); // 获取原始报错信息

    // 处理报错消息
    let message = '请求失败';
    if (typeof exceptionResponse === 'string') {
      message = exceptionResponse;
    } else if (typeof exceptionResponse === 'object' && (exceptionResponse as any).message) {
      // 这里的逻辑是为了兼容 class-validator 的验证错误（它是一个数组）
      const msg = (exceptionResponse as any).message;
      message = Array.isArray(msg) ? msg.join('; ') : msg;
    }

    // ⚡️ 核心：重写返回格式，让它长得和成功时一样
    response
      .status(status)
      .json({
        code: status,        // 把 HTTP 状态码作为业务 code (或者你可以自定义)
        msg: message,        // 统一叫 msg，不再叫 message
        data: null,          // 出错时 data 为空
        timestamp: new Date().toISOString() // 顺便加个时间戳，方便排查
      });
  }
}