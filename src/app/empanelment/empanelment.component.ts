import { Component, OnInit } from '@angular/core';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';

@Component({
  selector: 'app-empanelment',
  templateUrl: './empanelment.component.html',
  styleUrls: ['./empanelment.component.css']
})
export class EmpanelmentComponent implements OnInit {

  rowData:any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  private gridApi: any;
  languageData:any;
  private gridColumnApi: any;
  constructor( public aapi: AdminApiService, private spinner:SpinnerService, public languageDataService:GetLanguageDataService) {

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    this. getList();
   }

  ngOnInit(): void {
  }

  getList() {
    this.aapi.getCustomerEmpanelmentList().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        console.log(this.rowData, "EmpanelList");
      } else if (res.status == 'fail') {
      }
    });

  }

}
