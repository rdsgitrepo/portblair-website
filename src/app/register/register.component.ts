import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  constructor(private spinner:SpinnerService,) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
  }

  ngOnInit(): void {
  }

}
