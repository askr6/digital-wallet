import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CredentialState } from './credential.reducer';

const selectCredentialState = createFeatureSelector<CredentialState>('credentials');

export const selectAllCredentials = createSelector(
  selectCredentialState,
  state => state.credentials
);

export const selectLoading = createSelector(
  selectCredentialState,
  state => state.loading
);

export const selectError = createSelector(
  selectCredentialState,
  state => state.error
);