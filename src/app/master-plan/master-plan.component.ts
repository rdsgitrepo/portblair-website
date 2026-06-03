import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-master-plan',
  templateUrl: './master-plan.component.html',
  styleUrls: ['./master-plan.component.css']
})
export class MasterPlanComponent implements OnInit {

  pdfSrc = 'assets/images/master plan of PB.pdf';
  pdfZoom = 1.5;
  showViewer:any=true;
  fitToPage = 1;  // pdfSrc: any = require('path/to/your/pdf/file.pdf');
  pdfPage = 1;
  pdfOriginalSize = true;
  pdfRotation = 0;
  pdfShowAll = true;
  pdfFitToPage = true;
  pdfExternalLinks = true;
  pdfAutoResize = true;
  rotationAngle = 0;


  constructor(private spinner:SpinnerService,) { 
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
    this.fitToPage = Number('fit');

  }

  ngOnInit(): void {
  }

  zoomIn() {
    this.pdfZoom += 0.1;
  }

  zoomOut() {
    this.pdfZoom -= 0.1;
  }

  rotatePdf() {
    this.rotationAngle = (this.rotationAngle + 90) % 360; 
   }

 

}
