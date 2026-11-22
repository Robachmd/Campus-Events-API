import {Injectable,NestInterceptor,ExecutionContext,CallHandler,} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import type { Request } from 'express';

@Injectable()
export class EnvelopeInterceptor implements NestInterceptor {
intercept(ctx: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = ctx.switchToHttp().getRequest<Request>();

    return next.handle().pipe(map((data) => ({ data,
        requestId: req.headers['x-request-id'],
        timestamp: new Date().toISOString(),
    })),
    );
}
}
