import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { FormBuilder } from '@angular/forms';
import { AdminApiService } from '../admin-api.service';
import { NotificationService } from '../notification.service';

@Component({
  selector: 'app-key-personnel',
  templateUrl: './key-personnel.component.html',
  styleUrls: ['./key-personnel.component.css']
})
export class KeyPersonnelComponent implements OnInit {

  languageData:any;

  constructor(
     private router: Router,
         private formBuilder: FormBuilder,
         private aapi: AdminApiService,
         private notifyService: NotificationService, 
         private spinner:SpinnerService,
         private sanitizer: DomSanitizer,
     public languageDataService:GetLanguageDataService) {  
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
    this.loadKeyPersonnel();
   }


  ngOnInit(): void {
  }

  
    getSafeHtml(htmlText: string){
      let safeHtml: SafeHtml = this.sanitizer.bypassSecurityTrustHtml(htmlText);
      return safeHtml;
    }
  
  keyPersonnel: any = {};
     loadKeyPersonnel(){
      this.aapi.getKeyPersonnel().subscribe((res: any) => {
          if (res.status) {
            if (res.response && res.response.length>0){
              this.keyPersonnel = res.response[0];
              
            }
          } 
      },(err: any)=>{
      }); 
    }

}
