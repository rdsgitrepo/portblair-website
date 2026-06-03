import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-online-services',
  templateUrl: './online-services.component.html',
  styleUrls: ['./online-services.component.css']
})
export class OnlineServicesComponent implements OnInit {

  constructor(private router:Router,private spinner:SpinnerService,) { 
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
  }

  ngOnInit(): void {
  }


  
  homePage(){
    this.router.navigateByUrl('home');
  }
  default(){
    console.log("Default")
  }
  primary(){
    console.log("primary")
  }
  secondary(){
    console.log("secondary")
  }

  // openPropertyTax(){
  //   this.router.navigateByUrl('/services/property-tax');
  // }
  waterAndConservancyPage(){
    this.router.navigateByUrl('water-and-conservancy');
  }

  openCommercialWater(){
    this.router.navigateByUrl('commercial-water');
  }
  openShopRent(){
    this.router.navigateByUrl('shoprent');
  }

}
