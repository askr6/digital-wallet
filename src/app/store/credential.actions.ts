import { createAction, props } from '@ngrx/store';
import { Credential } from '../core/models/credential.model';

export const loadCredentials = createAction('[Credential] Load');

export const loadCredentialsSuccess = createAction(
  '[Credential] Load Success',
  props<{ credentials: Credential[] }>()
);

export const loadCredentialsFailure = createAction(
  '[Credential] Load Failure',
  props<{ error: string }>()
);