import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/api.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { LoadingService } from 'src/app/loading.service';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/spinner.service';



@Component({
  selector: 'app-services-dashboard',
  templateUrl: './services-dashboard.component.html',
  styleUrls: ['./services-dashboard.component.css']
})
export class ServicesDashboardComponent implements OnInit {
  click:any=true;
  divClicked:any;
  languageData: any;

  errTxt = '';
  navigateUrl='';
  submitted = false;
  loginForm:any = {
    mobile:'',
    password:''
  }
  constructor(private languageDataService:GetLanguageDataService,public loader:LoadingService,
    private api:ApiService,private router:Router,private spinner:SpinnerService) {
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
   }

  ngOnInit(): void {
  }

  liClicked(x:any){
    this.divClicked = x;
  }
  loginforServices(){
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    let data = localStorage.getItem('user')
      if(data){
        return true;
      }else{
               
        return false;
      }    
  }
  navigateToServices(data:any){
    if(data == 1){
      this.router.navigateByUrl('../user-dashboard/property-tax');
    }
    else if(data == 2){
      this.router.navigateByUrl('/user-dashboard/water-and-conservancy');
    }
    else if(data == 3){
      this.router.navigateByUrl('/user-dashboard/commercial-water');
    }
    else if(data == 4){
      this.router.navigateByUrl('/user-dashboard/shop-rent');
    }   
    else if(data == 5){
      this.router.navigateByUrl('/user-dashboard/master-information');
    }
    else if(data == 6){
      this.router.navigateByUrl('/user-dashboard/assessment');
    }
  }
  openLoginModal(data:any){
    this.navigateUrl = data;
    let element = document.getElementById("loginButtonServices") as HTMLElement;
    element.click();

  }
  navigate:any = '';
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

        let element = document.getElementById("modalCloseButtonServices") as HTMLElement;
        element.click();
        this.loader.toggleLoading(true);
        setTimeout(()=>{
          this.router.navigateByUrl(this.navigateUrl);
        },500);
        this.loader.toggleLoading(false);
        console.log("Login Success","Successfully loggedin!");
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
