import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';


@Component({
  selector: 'app-investments',
  templateUrl: './investments.component.html',
  styleUrls: ['./investments.component.css']
})
export class InvestmentsComponent implements OnInit {

  rowData:any=[];
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  languageData:any;
  private gridApi: any;
  private gridColumnApi: any;
  constructor( public aapi: AdminApiService,
     private spinner:SpinnerService,
     public languageDataService:GetLanguageDataService
     ) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    this. getList();

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
   }

  ngOnInit(): void {
  }

  getList() {
    this.aapi.getinvestmentslist().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response?.filter((item: any)=>item.status=="ACTIVE");
        console.log(this.rowData, "EmpanelList");
      } else if (res.status == 'fail') {
      }
    });

  }

}import { GetLanguageDataService } from '../get-language-data.service';

