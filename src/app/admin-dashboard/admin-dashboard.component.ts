import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  constructor(
        private router:Router
  ) { 

  }

  userProfileCheck:any;

  ngOnInit(): void {
      let user:any  = localStorage.getItem('user');
      let userRole:any = localStorage.getItem('userRole');

      if(userRole){
        this.router.navigateByUrl("/admin-dashboard/admin-home");
      }else{
        this.router.navigateByUrl("admin-login");
      }
    
  }

}
