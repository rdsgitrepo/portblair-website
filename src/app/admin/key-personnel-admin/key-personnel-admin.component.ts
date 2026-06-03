import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';

@Component({
  selector: 'app-key-personnel-admin',
  templateUrl: './key-personnel-admin.component.html',
  styleUrls: ['./key-personnel-admin.component.css']
})
export class KeyPersonnelComponentAdmin implements OnInit {
  columnDefs: ColDef[];
  rowData: any;
  formGroup: FormGroup;
  submitted = false;
  // buttonName:any = "Submit";
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  }
  gridApi: any;
  gridColumnApi: any;
  constructor( private router: Router,
    private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private notifyService: NotificationService, private spinner:SpinnerService,) { 
    this.formGroup = this.formBuilder.group({
      id: 0,
      keypersonId: 0,
      keyperson: {id:0},
      description: ['', [Validators.required]],
      status: 'ACTIVE',

    });
    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 150 },
      { headerName: 'Key Person', field: 'keyperson.name', sortable: true, filter: true, width: 1000 },
      { headerName: 'Description', field: 'description', sortable: true, filter: true, width: 1000 },
    ];
    this.loadKeyPersonnel();
    this.loadDirectorsList();
  }

  ngOnInit(): void {
    
  }

  directorList: Array<any> = [];
  loadDirectorsList() {
    this.spinner.show();
    this.aapi.getdirectors().subscribe((res) => {
      console.log(res, "load data");
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          // Filter out records where status is "active"
          // const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
          // Assign filtered records to rowData property of ag-Grid
          this.directorList = res.response;
  
          // Optionally, if you're using ag-Grid API
          // this.gridApi.setRowData(this.rowData);
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }
  
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.loadKeyPersonnel();
  }
  loadKeyPersonnel(){
    this.spinner.show();
    this.aapi.getKeyPersonnel().subscribe((res: any) => {
      console.log(res,"checking")
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          console.log(this.rowData, "loadgetKeyPersonnel");

          if (res.response && res.response.length>0){
            let keyPersonnel = res.response[0];
            this.formGroup.controls['id'].setValue(keyPersonnel.id);
            this.formGroup.controls['keyperson'].setValue({id:keyPersonnel.keyperson.id});
            this.formGroup.controls['keypersonId'].setValue(keyPersonnel.keyperson.id);
            this.formGroup.controls['description'].setValue(keyPersonnel.description);
            // this.formGroup.controls['status'].setValue('ACTIVE');
          }
          


        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    }); 
  }
  onSubmit(formData: any) {
    this.submitted = true;
   if (this.formGroup.invalid) return;
    console.log(formData, "---------------------------");
    formData.keyperson = {id: formData.keypersonId}
    this.aapi.saveKeyPersonnels(formData).subscribe((res) => {
      this.submitted = false;
      console.log(res,"-----checking----");

      if (res.status) {
        this.loadKeyPersonnel();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['keyperson'].setValue({id:0});
        this.formGroup.controls['description'].setValue('');
        this.formGroup.controls['status'].setValue('ACTIVE');
        this.len = null;
        this.notifyService.showSuccess('Success', res.message);
      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }

  dlength: any = '5000';
  len: any;

  descriptionLength() {
    let discription = this.formGroup.controls['description'].value;
    this.len = this.dlength - discription.length;
  }
  lengthReset() {
    this.len = null;
  }

}
