import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export const langGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);

  const allowedLangs = ['en', 'ar'];

  const lang = segments[0]?.path;
  if(allowedLangs.includes(lang)){
    return true;
    
  }

  return router.createUrlTree(['/ar']);
  console.log("lag " , lang);
  
 
};
