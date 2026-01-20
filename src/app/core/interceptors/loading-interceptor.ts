import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loading = inject(LoadingService);
  // evita piscar em assets/etc.
  if (!req.url.startsWith('/api/')) return next(req);

  loading.start();
  return next(req).pipe(finalize(() => loading.stop()));
};
