import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiService } from '../api.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { LoadingService } from '../loading.service';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-admin-header',
  templateUrl: './admin-header.component.html',
  styleUrls: ['./admin-header.component.css']
})
export class AdminHeaderComponent implements OnInit {

  userProfile:any;
  user:any;
  userId:any;
  loginButton:any;
  submitted = false;
  errTxt = '';
  navigateUrl='';
  loginForm:any = {
    mobile:'',
    password:''
  }
  isLoginOpen:boolean=false;
  languageData:any;
  constructor(
        private router:Router,private api:ApiService,public loader:LoadingService,
        private languageDataService:GetLanguageDataService,  private spinner:SpinnerService
  ) { 
    //  let data = localStorage.getItem('user')
    //   if(data){
    //     let user = JSON.parse(data);
    //     this.loginButton = "LOG OUT"
    //   }
     this.userProfile = localStorage.getItem('user');
     this.userProfile = JSON.parse(this.userProfile);    
     console.log(this.userProfile,"----USER PROFILE");
     this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
  }

  ngOnInit(): void {
  }

  checkUserLoginforProfile(){
    this.user = (localStorage.getItem('user'));
    this.userId = (localStorage.getItem('userId'));
    if((this.user != null)&&(this.user != "")){
      return false;
    }else{
      return true;
    }
  }

  checklogin(){
    let data = localStorage.getItem('userRole')
      if(data){
        // let user = JSON.parse(data);
        this.loginButton = "Logout"
        return {val:true,dat:"Logout"};
      }else{
        this.loginButton = "Login";
        return {val:false,dat:"Login"};
      }

  }

  loginforServices(){
    let data = localStorage.getItem('user')
      if(data){
        return true;
      }else{
        
        return false;
      }

  }

  get userName(){
    let name = localStorage.getItem('name');
    return name;
  }

  navigateToServices(){
    this.router.navigateByUrl('services');
  }

  logOut(){
    Swal.fire({
      title: 'Are you sure! to Log out',
      icon: 'question',
      showCancelButton: true, 
      cancelButtonText: 'Cancel',       
      confirmButtonText: 'OK',
      confirmButtonColor: '#1abc9c',
    }).then((result) => {
      if (result.value) {
       
        window.localStorage.removeItem('user');
        window.localStorage.removeItem('userId');
        window.localStorage.removeItem('userRole');
        this.router.navigateByUrl("/admin-login");
      
      }
    });

  }

  navigateToLoginPage(data:String){
    this.router.navigateByUrl('login');
    let navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify(data)
      }
    };
    this.router.navigate(['login'], navigationExtras);
    console.log(navigationExtras,"------item");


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
  contactUs(){
    this.router.navigateByUrl('contact-us');
   }
  census(){
    this.router.navigateByUrl('census');
  }
  cityMap(){
    this.router.navigateByUrl('city-map');
  }
  
  importantLinks(){
    this.router.navigateByUrl('important-links');
  }
  newsUpdates(){
    this.router.navigateByUrl('news-updates');
  }
  masterPlan(){
    this.router.navigateByUrl('master-plan');
  }
  tourismPage(){
    this.router.navigateByUrl('tourism');
  }
  cityProfile(){
    this.router.navigateByUrl('city-profile');
  }
  galleryPage(){
    this.router.navigateByUrl('gallery');
  }

  galleryUploadPage(){
    this.router.navigateByUrl('/admin-dashboard/file-upload');
  }

  homePage(){
    this.router.navigateByUrl('/admin-dashboard/admin-home');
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
  notifications(){
    this.router.navigateByUrl('/admin-dashboard/notifications');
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

  // kooappPage(){
  //   let url = this.api.kooapp;
  //   window.open(url,"_blank");
  // }

  // linkedinPage(){
  //   let url = this.api.linkedin;
  //   window.open(url,"_blank");
  // }


  checklanguage(){
    let data = localStorage.getItem('language')
      if(data == 'hindi'){       
        
        return {val:"english",dat:"Change to English"};
      }else{
   
        return {val:'hindi',dat:"हिंदी में बदलें।"};
      }
  }

  languageChange(lng:any) {
    console.log(lng,"--@ language to select");
    localStorage["language"] = lng;
    this.languageDataService.changeSelectedLanguageData();
  }

  //-----OPPORTUNITIES
  investments(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-investments')
   }
   career(){
    this.router.navigateByUrl('/admin-dashboard/career-and-training');

  }
   training(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-training')

   }
   tenders(){
    this.router.navigateByUrl('/admin-dashboard/tenders');
  }
   empanelment(){
    this.router.navigateByUrl('/admin-dashboard/creation-of-empanelment')

   }


}
