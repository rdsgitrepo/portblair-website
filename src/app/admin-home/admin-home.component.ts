import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { LoadingService } from '../loading.service';
import { SpinnerService } from '../spinner.service';
import { Router } from '@angular/router';
import { InvestmentsComponent } from '../investments/investments.component';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent implements OnInit {
  

  constructor( private router:Router,private api:ApiService,public loader:LoadingService,
    private languageDataService:GetLanguageDataService,  private spinner:SpinnerService
) { }

  ngOnInit(): void {
  }

  
  galleryUploadPage(){
    this.router.navigateByUrl('/admin-dashboard/file-upload');
  }
  
  contactFormReport(){
    this.router.navigateByUrl('/admin-dashboard/contact-form-report');
  }
  feedbackFormReport(){
    this.router.navigateByUrl('/admin-dashboard/feedback-form-report');
  }
  galleryCategory(){
    this.router.navigateByUrl('/admin-dashboard/gallery-category');
  }
  events(){
    this.router.navigateByUrl('/admin-dashboard/events');
  }
  directors(){
    this.router.navigateByUrl('/admin-dashboard/board-of-directors');
  }
  
  newsCreation(){
    this.router.navigateByUrl('/admin-dashboard/news-creation')
  }	
  calendarEvents(){
    this.router.navigateByUrl('/admin-dashboard/calendar-events');
  }
  tourist(){
    this.router.navigateByUrl('/admin-dashboard/tourist-places');
  }
  investments(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-investments');
  }
  career(){
    this.router.navigateByUrl('/admin-dashboard/career-and-training');
  }
 
  training(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-training');
  }
  tenders(){
    this.router.navigateByUrl('/admin-dashboard/tenders');
  }

  empanelment(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-empanelment');
  }

  notifications(){
    this.router.navigateByUrl('/admin-dashboard/notifications');
  }
  message(){
    this.router.navigateByUrl('/admin-dashboard/ceo-message');  
  }

  keyPersonnel(){
    this.router.navigateByUrl('/admin-dashboard/key-personnel');  
  }

}
