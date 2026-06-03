import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminApiService } from 'src/app/admin-api.service';
import { ApiService } from 'src/app/api.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { LoadingService } from 'src/app/loading.service';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-services-home',
  templateUrl: './services-home.component.html',
  styleUrls: ['./services-home.component.css']
})
export class ServicesHomeComponent implements OnInit {

  isProfileButtonHidden: boolean = true;
  isLoginButtonHidden:boolean = true;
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

  constructor( private router:Router,private api:ApiService,public loader:LoadingService,
    private languageDataService:GetLanguageDataService, private spinner:SpinnerService,
    private aapi:AdminApiService,) { }

  ngOnInit(): void {
  }

  loginforServices(){
    let data = localStorage.getItem('user')
      if(data){
        return true;
      }else{
        
        return false;
      }

  }


   openLoginModal(data:any){
    this.navigateUrl = data;
    let element = document.getElementById("loginButton") as HTMLElement;
    element.click();

  }

  login(formData:any){
    this.spinner.show();
     // this.isLoginOpen = true;
     let details = formData.value;
 
     this.submitted = true;
     if((details.mobile == '')||(details.password == '') ) return;
     console.log(formData.value ,"checkk login");
     this.api.authenticateCitizen(formData.value).subscribe((res)=>{
       console.log(res,"----login")
       setTimeout(() => {
         this.spinner.hide();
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
     },400);   
    
     },err=>{
       this.errTxt = JSON.stringify(err);
     });
   }

   propertyTax(){
    this.router.navigateByUrl('user-dashboard/property-tax');
   }
   waterAndConservancy(){
    this.router.navigateByUrl('user-dashboard/water-and-conservancy');
   }
   commercialWater(){
    this.router.navigateByUrl('user-dashboard/commercial-water');
   }
   shopRent(){
    this.router.navigateByUrl('user-dashboard/shop-rent');
   }
   revenceInformation(){
    this.router.navigateByUrl('user-dashboard/master-information');
   }
   assessment(){
    this.router.navigateByUrl('user-dashboard/assessment');
   }
}
