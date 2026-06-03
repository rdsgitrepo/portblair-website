import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-disclaimer',
  templateUrl: './disclaimer.component.html',
  styleUrls: ['./disclaimer.component.css']
})
export class DisclaimerComponent implements OnInit {

  constructor( private spinner:SpinnerService,) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
  }
  ngOnInit(): void {
  }

}
