import { Component, OnInit } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-btn-cell-renderer',
  templateUrl: './btn-cell-renderer.component.html',
  styleUrls: ['./btn-cell-renderer.component.css']
})
export class BtnCellRendererComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  public params: any;

  agInit(params: any): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params; // Don't use params.value here
    return true;
  }

  btnClickedHandler(ev: any) {
    // Pass the row data instead of the params
    if (this.params.clicked) {
      this.params.clicked(this.params.data);
    }
  }
}