import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  isLoading = false;

  constructor() { }

  show(){
    this.isLoading = true;
    console.log(this.isLoading,"@@ Loader Started!");
  }

  hide(){
    this.isLoading = false;
    console.log(this.isLoading,"@@ Loader Stopped!");

  }
  
}
