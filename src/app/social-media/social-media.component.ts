import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-social-media',
  templateUrl: './social-media.component.html',
  styleUrls: ['./social-media.component.css']
})
export class SocialMediaComponent implements OnInit {

  languageData:any;

  constructor(private spinner:SpinnerService, public languageDataService:GetLanguageDataService, private api: ApiService) { 

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);  }
  ngOnInit(): void {
  }

  
  faceBookPage(){
    let url = this.api.facebook;
    window.open(url,"_blank");
  }

  instagramPage(){
    let url = this.api.instagram;
    window.open(url,"_blank");
  }

  pintrestPage(){
    let url = this.api.pintrest;
    window.open(url,"_blank");
  }

  snapchatPage(){
    let url = this.api.snapchat;
    window.open(url,"_blank");
  }

  xtwitterPage(){
    let url = this.api.xtwitter;
    window.open(url,"_blank");
  }

}
