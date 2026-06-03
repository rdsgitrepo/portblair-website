import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-show-notifications',
  templateUrl: './show-notifications.component.html',
  styleUrls: ['./show-notifications.component.css']
})
export class ShowNotificationsComponent implements OnInit {

  rowData: any=[];
  currentDate = new Date();
  last20Days = [];
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;
  constructor(public aapi: AdminApiService, private spinner: SpinnerService, private datePipe: DatePipe) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);
    this.getList();
  }

  ngOnInit(): void {
  }
  value: any;
  getList() {
    this.aapi.getCustomerNotifications().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        console.log(this.rowData, "Notifications");
      } else if (res.status == 'fail') {
      }
    });

  }

}






