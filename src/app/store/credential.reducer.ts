import { createReducer, on } from '@ngrx/store';
import { Credential } from '../core/models/credential.model';
import * as CredentialActions from './credential.actions';

export interface CredentialState {
  credentials: Credential[];
  loading: boolean;
  error: string | null;
}

export const initialState: CredentialState = {
  credentials: [],
  loading: false,
  error: null
};

export const credentialReducer = createReducer(
  initialState,
  on(CredentialActions.loadCredentials, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(CredentialActions.loadCredentialsSuccess, (state, { credentials }) => ({
    ...state,
    loading: false,
    credentials
  })),
  on(CredentialActions.loadCredentialsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);