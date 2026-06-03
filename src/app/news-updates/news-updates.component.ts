import { Component, OnInit } from '@angular/core';
import { GetLanguageDataService } from '../get-language-data.service';
import { AdminApiService } from '../admin-api.service';
import { FileUploadService } from '../file-upload.service';
import { SpinnerService } from '../spinner.service';
declare var $: any;

@Component({
  selector: 'app-news-updates',
  templateUrl: './news-updates.component.html',
  styleUrls: ['./news-updates.component.css']
})
export class NewsUpdatesComponent implements OnInit {
  
  popular :any=[];
  regular :any=[];
  newscreation:any=[];
  modeldisplay:any;
  languageData:any;

  constructor(
    public aapi:AdminApiService, private spinner:SpinnerService, public languageDataService:GetLanguageDataService
    ) { 

      this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
        this.languageData = res;
      });
      this.languageDataService.changeSelectedLanguageData();

      this.spinner.show();
      setTimeout(() => {
        this.spinner.hide();
      },400);
    this.loadNewsUpdate();
  }

  ngOnInit(): void {
  }
  selectedCategory:any;
  newsupdates:any = [];
  filesList:any=[];

  loadNewsUpdate(){
    this.aapi.getCustomerNewsupdateList().subscribe((res) => {
      if (res.status) {
        this.newscreation = res.response;
        console.log(this.newscreation,"newscreation")
        this.newscreation.forEach((ele:any) => {
          if(ele.type == 'POPULAR'){
            this.popular.push(ele);
             console.log(ele,"regular********************");
             
          }
          // else if(ele.type == 'POPULAR')
          // {
          //   this.popular.push(ele);
          // }
          
        });
        
      } 
      })
  }
  news:any;
  openNews(id:any){
    console.log(id,"id check");
  let newsid=id;
  this.aapi.getnewsupdate().subscribe((res:any) =>
  {
    if(res.status){
      this.news =res.response;
      this.news.forEach((ele:any) =>{
        if (ele.id ==newsid){
          this.modeldisplay = ele;
        }
      })
    }
  })
  console.log(this.modeldisplay,"this.tourismElement");
  
    console.log("myModal")
    $("#myModal").modal("show")
  
   }

   closeModal(){
    $("#myModal").modal("hide")
   }
  
}
