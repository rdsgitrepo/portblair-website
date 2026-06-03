import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../admin-api.service';
import { ApiService } from '../api.service';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';


@Component({
  selector: 'app-directors',
  templateUrl: './directors.component.html',
  styleUrls: ['./directors.component.css']
})
export class DirectorsComponent implements OnInit {
  rowData: any;
  chairman: any = [];
  boardofdirectors: any = [];
  ceo: any = [];
  languageData:any;
  
  constructor(
    private spinner:SpinnerService,

    public aapi: AdminApiService,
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
    //this.loadList();
    this.loaddirectors();
  }

  ngOnInit(): void {
  }

  // loadList() {
  //   this.aapi.getBoardofDirectorsList().subscribe((res: any) => {
  //     console.log(res);
  //     // setTimeout(() => {
  //     if (res.status) {
  //       // this.notifyService.showSuccess("Success",res.data.message);
  //       this.rowData = res.response;
  //       this.rowData.forEach((ele: any) => {
  //         if (ele.role == "Chairman") {
  //           this.chairman.push(ele);
  //         }else if (ele.role == "Board Of Directors") {
  //           this.BoardofDirectorsList.push(ele);
  //         }else if (ele.role == "CEO") {
  //           this.ceo.push(ele);
  //         }

  //       })
  //       console.log(this.chairman);
  //       console.log(this.BoardofDirectorsList);
  //       console.log(this.ceo);
  //       // console.log(this.rowData);
  //       // this.gridApi.setRowData(this.rowData);
  //     } else if (res.status == 'fail') {

  //     }


  //     // }, 1000);
  //   });


  // }

  loaddirectors(){
    this.aapi.getdirectors().subscribe((res) => {
      if (res.status) {
        const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
          // Assign filtered records to rowData property of ag-Grid
          this.rowData = activeRecords;
        console.log(this.rowData,"newscreation")
        this.rowData.forEach((ele:any) => {
          if(ele.role == "CEO"){
             this.ceo.push(ele);
             console.log(ele,"ceo********************");
          }
          else if(ele.role == "Board Of Directors")
          {
            this.boardofdirectors.push(ele);
            console.log(ele,"bod********************");
          }

          else if(ele.role == "Chairman")
          {
            this.chairman.push(ele);
            console.log(ele,"chairman********************");
          }
        });
      }
      })


}
}
