import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {

  selectedValue: any = "ACTIVE";
  formGroup: FormGroup;
  button: string = "Submit";
  columnDefs: ColDef[];
  submitted = false;
  rowData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;
  buttonName: any = "Submit";
  notifications: any[] = [];

  constructor(private formBuilder: FormBuilder,
    private aapi: AdminApiService, private spinner: SpinnerService,
    private notifyService: NotificationService,
    private datePipe: DatePipe) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);
    this.formGroup = this.formBuilder.group({
      id: 0,
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      status: ['ACTIVE'],
    });

    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 100 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true, width: 450 },
      { headerName: 'Description', field: 'description', sortable: true, filter: true, editable: true, width: 300 },
      { headerName: 'Status', field: 'status', sortable: true, filter: true },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            window.scroll(0,0);
            this.buttonName = "Update";
            let data = field.data;
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title);
            this.formGroup.controls['description'].setValue(data.description);
            this.selectedValue = data.status;
            this.formGroup.controls['status'].setValue(data.status);

          },
          label: "Edit"
        },
        minWidth: 150,
      },
    ];
    this.getNotificationsList();
  }

  ngOnInit(): void {
  }
  get D(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getNotificationsList();
  }

  getNotificationsList() {
    this.spinner.show();
    this.aapi.getnotifications().subscribe((res) => {
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          this.rowData.forEach((ele: any) => {
            this.rowData = res.response.sort((a: any, b: any) => b.id - a.id).slice(0, 20);
          });
          console.log(this.rowData, "tendersList");
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });

  }

  onSubmit(formData: any) {
    formData.role = formData.status;
    console.log("check", formData)
    this.submitted = true;
    console.log("check", formData)
    if (this.formGroup.invalid) return;
    this.spinner.show();
    this.aapi.savenotifications(formData).subscribe((res) => {
      console.log(res, "save response");
      this.buttonName = "Submit";
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.submitted = false;
          this.getNotificationsList();
          this.formGroup.controls['id'].setValue(0);
          this.formGroup.controls['title'].setValue('');
          this.formGroup.controls['description'].setValue('');
          this.formGroup.controls['status'].setValue('ACTIVE');
          this.len = null;
          this.selectedValue = '';
          this.notifyService.showSuccess('Success', res.message);

        } else if (!res.status) {
          this.notifyService.showError('Failed', res.message);
        }

      }, 400);

    });

  }

  dlength: any = '5000';
  len: any;

  discriptionlength() {
    let discription = this.formGroup.controls['description'].value;
    this.len = this.dlength - discription.length;
  }
  lengthReset() {
    this.len = null;
  }
}



