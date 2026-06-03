import { Component, OnInit } from '@angular/core';
import { GetLanguageDataService } from '../get-language-data.service';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent implements OnInit {
  languageData: any;
  constructor(private router:Router,private languageDataService:GetLanguageDataService) {
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
   }
  ngOnInit(): void {
  }
}
