import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../api.service';
import { AdminApiService } from '../admin-api.service';
import Swal from 'sweetalert2'
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  submitted=false;
  errTxt = '';
  navigateUrl:any;
  constructor(
    private api:ApiService,
    private aapi:AdminApiService,
    private route: ActivatedRoute,
    private router:Router,
    private spinner:SpinnerService
  ) { }

  ngOnInit(): void {
    let data:any;
    // let gallaryList:any = [];
    // gallaryList =  this.apiService.notification;
    // this.route.queryParams.subscribe(params => {
    //   if (params && params['special']) {
    //     data = JSON.parse(params['special']);
    //     console.log(data,"-------data by navigation");
    //     this.navigateUrl = data;
    //   }
    // });
  }


  login(formData:any){
    let details = formData.value;
    console.log(formData.value ,"checkk login");
    this.submitted = true;
    if((details.username == '')||(details.password == '') ) return;
    this.spinner.show();
    console.log(formData.value ,"checkk login");
    this.aapi.authenticate(formData.value).subscribe((res)=>{
      console.log(res,"----login")
      this.submitted = false;      
      if(res.token){

        // let element = document.getElementById("adminLoginModalClose") as HTMLElement;
        // element.click();


        localStorage["user"] = JSON.stringify(res);
        localStorage["userId"] = res.user.id;
        localStorage["userRole"]= res.userRole;
        localStorage["name"] = res.name;

        this.submitted = false;
        this.spinner.hide();
        
        setTimeout(()=>{
            this.router.navigateByUrl('admin-dashboard');
            // this.showAdminDashBoard = true;
            // this.showUserDashBoard = false;
        },800);

        console.log("Login Success","Successfully loggedin!");

      }else {
      //  this.notifyService.showError("Login Failed",res.message);
        this.submitted=true;
        this.spinner.hide();

        console.log("LOGIN FAILED");
        Swal.fire({
          title: 'Login Error',
          text: 'Wrong Credentials',
          icon: 'info',
          confirmButtonText: 'OK'
        });
      }   
      });
  }

}
