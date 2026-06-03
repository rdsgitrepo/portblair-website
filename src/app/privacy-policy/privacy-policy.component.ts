import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.css']
})
export class PrivacyPolicyComponent implements OnInit {

  constructor( private spinner:SpinnerService,) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
   }
  ngOnInit(): void {
  }

}
