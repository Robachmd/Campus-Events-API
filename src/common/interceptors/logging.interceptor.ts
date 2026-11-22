import { Injectable, NestInterceptor,ExecutionContext,CallHandler,Logger,} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import type { Request } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
private readonly logger = new Logger('HTTP');

intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const started = Date.now();
    const requestId = req.headers['x-request-id'];

    const handler = `${ctx.getClass().name}.${ctx.getHandler().name}`;

    return next.handle().pipe(
    tap({
        next: () => this.log(req, handler, requestId, started, 'ok'),
        error: (e) => this.log(req, handler, requestId, started, e.name),
    }),
    );
}

private log(
    req: Request,
    handler: string,
    id: string | string[] | undefined,
    started: number,
    outcome: string,
) {
    const ms = Date.now() - started;

    this.logger.log(
    `${req.method} ${req.url} -> ${handler} ${outcome} ${ms}ms [${id}]`,
    );
}
}