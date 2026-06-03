import { Component, OnInit } from '@angular/core';
import { GetLanguageDataService } from '../get-language-data.service';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-city-map',
  templateUrl: './city-map.component.html',
  styleUrls: ['./city-map.component.css']
})
export class CityMapComponent implements OnInit {
  languageData: any;
  pdfSrc = 'assets/images/Port blair map.pdf';
  pdfZoom = 0.9;
  showViewer:any=true;
  fitToPage = 1;  // pdfSrc: any = require('path/to/your/pdf/file.pdf');
  pdfPage = 1;
  pdfOriginalSize = false;
  pdfRotation = 0;
  pdfShowAll = false;
  pdfFitToPage = true;
  pdfExternalLinks = true;
  pdfAutoResize = true;
  rotationAngle = 0;
  constructor(private languageDataService:GetLanguageDataService,private spinner:SpinnerService, ) {
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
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
