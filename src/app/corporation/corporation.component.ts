import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';

@Component({
  selector: 'app-corporation',
  templateUrl: './corporation.component.html',
  styleUrls: ['./corporation.component.css']
})
export class CorporationComponent implements OnInit {
  languageData:any;
  constructor(    private spinner:SpinnerService,
    public languageDataService:GetLanguageDataService
    ) { 
      this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
        this.languageData = res;
      });
      this.languageDataService.changeSelectedLanguageData();
      
     }

  ngOnInit(): void {
  }

}
