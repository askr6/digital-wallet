import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { CredentialService } from '../core/services/credential.service';
import * as CredentialActions from './credential.actions';

@Injectable()
export class CredentialEffects {

  private actions$ = inject(Actions);
  private credentialService = inject(CredentialService);

  loadCredentials$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CredentialActions.loadCredentials),
      switchMap(() =>
        this.credentialService.getCredentials().pipe(
          map(credentials => CredentialActions.loadCredentialsSuccess({ credentials })),
          catchError(err =>
            of(CredentialActions.loadCredentialsFailure({ error: err.message }))
          )
        )
      )
    )
  );
}