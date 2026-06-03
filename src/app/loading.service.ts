import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private isLoading = new Subject<boolean>();
  isLoading$ = this.isLoading as Observable<any>;

  toggleLoading(val: boolean) {
    this.isLoading.next(val);
  }

  
  constructor() { }
}
