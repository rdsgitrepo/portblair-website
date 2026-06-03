import { Component, OnInit } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';

@Component({
  selector: 'app-show-tenders',
  templateUrl: './show-tenders.component.html',
  styleUrls: ['./show-tenders.component.css']
})
export class ShowTendersComponent implements OnInit {

  columnDefs: ColDef[];
  rowData:any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  private gridApi: any;
  languageData:any;
  private gridColumnApi: any;
  constructor( private aapi: AdminApiService, private spinner:SpinnerService,public languageDataService:GetLanguageDataService,) {

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    this.columnDefs = [
      { headerName: 'SL NO',   valueGetter:"node.rowIndex+1", field: 'id', sortable: true, filter: true, width:100 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true },
      { headerName: 'Start Date', field: 'sDate', sortable: true, filter: true },
      { headerName: 'End Date ', field: 'eDate', sortable: true, filter: true },
      { headerName: 'Status', field: 'status', sortable: true, filter: true },
      { headerName: 'Tender Link', field: 'tender_link', sortable: true,
        cellRenderer:function(params:any){
         return '<a href="'+params.value+'" target="_blank"/> TENDER LINK....                                                                                                                </a>'
        } },
      { headerName: 'Description', field: 'discription', sortable: true, filter: true, editable: true, }, 
      // {
      //   headerName: 'Action',
      //   cellRenderer: 'btnCellRenderer',
      //   cellRendererParams: {
      //     clicked: (field: any) => {
      //       console.log(field.data);
      //       this.button = "Update";
      //       let data = field.data;
      //       let stdate=data.start_date.slice(0,10);
      //       let endate=data.start_date.slice(0,10);
      //       this.editedCellData = field;
      //       this.formGroup.controls['id'].setValue(data.id);
      //       this.formGroup.controls['title'].setValue(data.title);
      //       this.formGroup.controls['start_date'].setValue(stdate);
      //       this.formGroup.controls['end_date'].setValue(endate);
      //       this.formGroup.controls['status'].setValue(data.status);
      //       this.formGroup.controls['tender_link'].setValue(data.tender_link);
      //       this.formGroup.controls['discription'].setValue(data.discription);
      //     },
      //     label: "Edit"
      //   },
      //   minWidth: 150,
      // },
    ];
    this. getTendersList();
   }

  ngOnInit(): void {
  }
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this. getTendersList();
  }

  getTendersList() {
    this.aapi.getCustomerTenders().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        // this.rowData.forEach((ele:any) => {
        //   ele.sDate = ele.start_date.slice(0,10);
        //   ele.eDate = ele.end_date.slice(0,10);
        // });
        console.log(this.rowData, "tendersList");
      } else if (res.status == 'fail') {
        // this.notifyService.showError('Failed', res.message);
      }
    });

  }
}
