// server/src/common/transform.interceptor.ts
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// 定义通用的响应格式
export interface Response<T> {
  data: T;
  code: number;
  msg: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    // next.handle() 就是 Controller 里返回的数据流
    // 我们用 pipe(管道) 和 map(映射) 对它进行“再包装”
    return next.handle().pipe(
      map(data => ({
        code: 200,        // 只要能走到这里，说明没有报错，统一定义为 200
        msg: 'success',   // 默认提示信息
        data: data        // 把 Controller 返回的真正数据塞到 data 字段里
      }))
    );
  }
}