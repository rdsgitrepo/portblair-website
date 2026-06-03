import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { AdminApiService } from '../admin-api.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-about-pbspl',
  templateUrl: './about-pbspl.component.html',
  styleUrls: ['./about-pbspl.component.css']
})
export class AboutPbsplComponent implements OnInit {
  rowData: any;
  chairman: any = [];
  boardofdirectors: any = [];
  ceo: any = [];
  languageData:any;
  
  constructor(
    private spinner:SpinnerService,

    public aapi: AdminApiService,
    public languageDataService:GetLanguageDataService,
    private sanitizer: DomSanitizer
  ) {
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.spinner.show();
      setTimeout(() => {
        this.spinner.hide();
      },400); 
    //this.loadList();
    this.loaddirectors();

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
  

  loaddirectors(){
    this.aapi.getActiveBoardofDirectorsList().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        console.log(this.rowData,"newscreation")
        this.rowData.forEach((ele:any) => {
          if(ele.role == "CEO"){
             this.ceo.push(ele);
             console.log(ele,"ceo********************");
          }
          else if(ele.role == "Board Of Directors")
          {
            this.boardofdirectors.push(ele);
            console.log(ele,"bod********************");
          }

          else if(ele.role == "Chairman")
          {
            this.chairman.push(ele);
            console.log(ele,"chairman********************");
          }
        });
      }
      })


}
}
