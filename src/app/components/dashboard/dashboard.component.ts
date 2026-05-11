import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Credential } from '../../core/models/credential.model';
import { loadCredentials } from '../../store/credential.actions';
import {
  selectAllCredentials,
  selectLoading,
  selectError
} from '../../store/credential.selectors';
import { SecureDataMaskComponent } from '../secure-data-mask/secure-data-mask.component';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SecureDataMaskComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit {

  credentials$!: Observable<Credential[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
user: any;

  constructor(
    private store: Store,
    private auth: AuthService
  ) {
    this.user = this.auth.user;
  }

  ngOnInit(): void {
    this.credentials$ = this.store.select(selectAllCredentials);
    this.loading$     = this.store.select(selectLoading);
    this.error$       = this.store.select(selectError);
    this.store.dispatch(loadCredentials());
  }

  retry(): void {
    this.store.dispatch(loadCredentials());
  }

  logout(): void {
    this.auth.logout();
  }

  trackById(_: number, credential: Credential): string {
    return credential.id;
  }
}