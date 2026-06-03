import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import { AdminApiService } from '../admin-api.service';
import { LoadingService } from '../loading.service';
import { GetLanguageDataService } from '../get-language-data.service';

@Component({
  selector: 'app-site-map',
  templateUrl: './site-map.component.html',
  styleUrls: ['./site-map.component.css']
})
export class SiteMapComponent implements OnInit {

  submitted = false;
  visitorsCount:any;
  errTxt = '';
  navigateUrl='';
  loginForm:any = {
    mobile:'',
    password:''
  }
  languageData:any;
  constructor(private spinner:SpinnerService,
    private router:Router,private api:ApiService,
    private aapi:AdminApiService, public loader:LoadingService,
    public languageDataService:GetLanguageDataService) {
      this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
        this.languageData = res;
      });
      this.languageDataService.changeSelectedLanguageData();
    
   }

  ngOnInit(): void {
  }
  faceBookPage(){
    let url = this.api.facebook;
    window.open(url,"_blank");
  }

  twitterPage(){
    let url = this.api.xtwitter;
    window.open(url,"_blank");
  }

  kooappPage(){
    let url = this.api.kooapp;
    window.open(url,"_blank");
  }

  linkedinPage(){
    let url = this.api.linkedin;
    window.open(url,"_blank");
  }

 //---CONTACT
 contactUs(){
  this.router.navigateByUrl('user-dashboard/contact-us');
 }
contactForm(){
  this.router.navigateByUrl('user-dashboard/contact-form');
 }
 socialmedia(){
  this.router.navigateByUrl('user-dashboard/social-media');
 }
 feedback(){
  this.router.navigateByUrl('user-dashboard/feedback');
 }

 //---DISCLAIMER
 disclaimer(){
  this.router.navigateByUrl('disclaimer');
 }
 privacyPolicy(){
  this.router.navigateByUrl('privacy-policy');
 }

//---PBSPL 
aboutUs(){
  this.router.navigateByUrl('user-dashboard/about-pbspl');
}
corporation(){
  this.router.navigateByUrl('user-dashboard/corporation');
}
msgfromceo(){
  this.router.navigateByUrl('user-dashboard/message-from-ceo');
}
boDirectorsPage(){
  this.router.navigateByUrl('user-dashboard/directors');
}
shareholdersPattern(){
  this.router.navigateByUrl('user-dashboard/shareholders-pattern');
}
keyPersonnel(){
  this.router.navigateByUrl('user-dashboard/key-personnel');
}

//---ONLINE SERVICES


//---EXPLORE
cityMap(){
  this.router.navigateByUrl('user-dashboard/city-map');
}
masterPlan(){
  this.router.navigateByUrl('user-dashboard/master-plan');
}
newsUpdates(){
  this.router.navigateByUrl('user-dashboard/news-updates');
}
census(){
  this.router.navigateByUrl('user-dashboard/census');
}
galleryPage(){
  this.router.navigateByUrl('user-dashboard/gallery');
}
tourismPage(){
  this.router.navigateByUrl('user-dashboard/tourism');
}
cityProfile(){
  this.router.navigateByUrl('user-dashboard/city-profile');
}
faq(){
  this.router.navigateByUrl('user-dashboard/faq');
 }
 showTenders(){
  this.router.navigateByUrl('user-dashboard/show-tenders');
 }
 events(){
  this.router.navigateByUrl('user-dashboard/show-events');
}
investments(){ 
  this.router.navigateByUrl('user-dashboard/investments');
 }
 careers(){
  this.router.navigateByUrl('user-dashboard/careers');
 }
 training(){
  this.router.navigateByUrl('user-dashboard/training');
}
empanelment(){
  this.router.navigateByUrl('user-dashboard/empanelment');
 }

 loginforServices(){
  let data = localStorage.getItem('user')
    if(data){
      return true;
    }else{
      
      return false;
    }
}
navigateToServices(){
  this.router.navigateByUrl('services');
}
openLoginModal(data:any){
  this.navigateUrl = data;
  let element = document.getElementById("loginButton") as HTMLElement;
  element.click();

}
login(formData:any){
  this.loader.toggleLoading(true);
  // this.isLoginOpen = true;
  let details = formData.value;

  this.submitted = true;
  if((details.mobile == '')||(details.password == '') ) return;
  console.log(formData.value ,"checkk login");
  this.api.authenticateCitizen(formData.value).subscribe((res)=>{
    console.log(res,"----login")
    this.loader.toggleLoading(false);
    this.submitted = false;      
    if(res.status){
      localStorage["user"] = JSON.stringify(res);
      localStorage["userId"] = res.userId;
      this.submitted = false;
      this.loginForm.mobile = '';
      this.loginForm.password = '';

      let element = document.getElementById("modalCloseButton") as HTMLElement;
      element.click();

      setTimeout(()=>{
        this.router.navigateByUrl(this.navigateUrl);
      },500);
      console.log("Login Success","Successfully loggedin!");
      // ($('#exampleModal') as any).modal('hide');
    }else {
    //  this.notifyService.showError("Login Failed",res.message);
      this.submitted=true;
      console.log("LOGIN FAILED");
    }   
 
  },err=>{
    this.errTxt = JSON.stringify(err);
  });
}

}
