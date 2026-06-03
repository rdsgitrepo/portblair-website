import { Component, OnInit } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';

@Component({
  selector: 'app-image-cell-renderer',
  templateUrl: './image-cell-renderer.component.html',
  styleUrls: ['./image-cell-renderer.component.css']
})
export class ImageCellRendererComponent implements OnInit {

  constructor(
        public aapi:AdminApiService,
  ) { }

  ngOnInit(): void {
  }

  public params: any;

  agInit(params: any): void {
    this.params = params;

    console.log(params,"@@@  !!!! IMg render");
  }

 
}
