import { Component, OnInit } from '@angular/core';
import { GetLanguageDataService } from '../get-language-data.service';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-census',
  templateUrl: './census.component.html',
  styleUrls: ['./census.component.css']
})
export class CensusComponent implements OnInit {
  languageData: any;

  constructor(private languageDataService:GetLanguageDataService,private spinner:SpinnerService,) {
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

}
