import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-screen-reader',
  templateUrl: './screen-reader.component.html',
  styleUrls: ['./screen-reader.component.css']
})
export class ScreenReaderComponent implements OnInit {

  constructor(
    private spinner:SpinnerService,
  ) { this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); }

  ngOnInit(): void {
  }

}
