import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminApiService } from '../admin-api.service';
import { NotificationService } from '../notification.service';
import { SpinnerService } from '../spinner.service';
import { BtnCellRendererComponent } from '../ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-ceo-message',
  templateUrl: './ceo-message.component.html',
  styleUrls: ['./ceo-message.component.css']
})
export class CeoMessageComponent implements OnInit {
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
    private notifyService: NotificationService,private spinner:SpinnerService,) { 
    this.formGroup = this.formBuilder.group({
      id: 0,
      message: ['', [Validators.required]],
      status: 'ACTIVE',

    });
    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 150 },
      { headerName: 'Message', field: 'message', sortable: true, filter: true, width: 1000 },
    ];
    this.loadCeoMessage();
  }

  ngOnInit(): void {
  }
  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }
  
  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.loadCeoMessage();
  }
  loadCeoMessage(){
    this.spinner.show();
    this.aapi.getCeoMessage().subscribe((res: any) => {
      console.log(res,"checking")
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          console.log(this.rowData, "loadCeoMessage");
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
    this.aapi.saveCeoMessage(formData).subscribe((res) => {
      this.submitted = false;
      console.log(res,"-----checking----");

      if (res.status) {
        this.loadCeoMessage();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['message'].setValue('');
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
    let discription = this.formGroup.controls['message'].value;
    this.len = this.dlength - discription.length;
  }
  lengthReset() {
    this.len = null;
  }

}
