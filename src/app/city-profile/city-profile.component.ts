import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-city-profile',
  templateUrl: './city-profile.component.html',
  styleUrls: ['./city-profile.component.css']
})
export class CityProfileComponent implements OnInit {

  constructor( private spinner:SpinnerService,) {
   
  }
  ngOnInit(): void {
  }

}
