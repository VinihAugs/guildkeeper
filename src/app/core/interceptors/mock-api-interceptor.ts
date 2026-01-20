import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { defer, from, map } from 'rxjs';
import { ApiError } from '../api-error';
import { handleMockRequest } from '../mock-backend';

function toJsonBody(body: unknown): unknown {
  // Angular HttpClient já manda objeto pronto; mas deixamos robusto.
  return body;
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/')) return next(req);

  const method = req.method.toUpperCase() as 'GET' | 'POST' | 'DELETE';
  const url = req.urlWithParams;
  const body = toJsonBody(req.body);

  return defer(() =>
    from(handleMockRequest(method, url, body)).pipe(
      map((r) =>
        new HttpResponse({
          status: r.status,
          body: r.json,
          url,
        }),
      ),
    ),
  );
};
