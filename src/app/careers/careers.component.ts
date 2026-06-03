import { Component, OnInit } from '@angular/core';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';

@Component({
  selector: 'app-careers',
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.css']
})
export class CareersComponent implements OnInit {

  rowData:any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  languageData:any
  private gridApi: any;
  private gridColumnApi: any;
  constructor( public aapi: AdminApiService,
     private spinner:SpinnerService,
     public languageDataService:GetLanguageDataService
     ) {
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
    this.aapi.getCustomerCareerAndTrainingList().subscribe((res) => {
      if (res.status) {
        const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
        this.rowData = activeRecords;
        console.log(this.rowData, "EmpanelList");
      } else if (res.status == 'fail') {
      }
    });

  }

}
