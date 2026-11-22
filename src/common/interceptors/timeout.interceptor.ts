import {Injectable,NestInterceptor,ExecutionContext,CallHandler,RequestTimeoutException,} from '@nestjs/common';
import {Observable,TimeoutError,timeout,catchError,throwError,} from 'rxjs';
@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
    timeout(5000),
    catchError((err) =>
        err instanceof TimeoutError
        ? throwError(() => new RequestTimeoutException())
        : throwError(() => err),
    ),
    );
}
}