import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { DatePipe } from '@angular/common';
import { SpinnerService } from 'src/app/spinner.service';
@Component({
  selector: 'app-tenders',
  templateUrl: './tenders.component.html',
  styleUrls: ['./tenders.component.css']
})
export class TendersComponent implements OnInit {

  // tendersList: any;
  submitted: any;
  formGroup: FormGroup;
  button: string = "Submit";

  columnDefs: ColDef[];
  rowData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;
  selectedDateTime: any = [];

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
      discription: [''],
      start_date: [''],
      end_date: [''],
      status: [''],
      tender_link: ['']
    });

    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 150 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true, width: 600 },
      { headerName: 'Start Date', field: 'sDate', sortable: true, filter: true },
      { headerName: 'End Date ', field: 'eDate', sortable: true, filter: true },
      // { headerName: 'Tender Link', field: 'tender_link', sortable: true,
      //   cellRenderer:function(params:any){
      //    return '<a href="'+params.value+'" target="_blank"/> TENDER LINK....                                                                                                                </a>'
      //   } },
      // { headerName: 'Description', field: 'discription', sortable: true, filter: true, editable: true, width:250  },
      { headerName: 'Status', field: 'status', sortable: true, filter: true, width: 200 },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            this.button = "Update";
            window.scroll(0,0);
            let data = field.data;
            let stdate = data.start_date.slice(0, 10);
            let endate = data.end_date.slice(0, 10);
            this.editedCellData = field;
            const startDate = new Date(data.start_date);
            const endDate = new Date(data.end_date);
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title); this.formGroup.controls['tender_link'].setValue(data.tender_link);            this.formGroup.controls['discription'].setValue(data.discription);
            this.formGroup.controls['start_date'].setValue(startDate.toISOString().slice(0, 16));
            this.formGroup.controls['end_date'].setValue(endDate.toISOString().slice(0, 16));
            // this.formGroup.controls['start_date'].setValue(this.selectedDateTime);
            // this.formGroup.controls['end_date'].setValue(this.selectedDateTime);
            this.formGroup.controls['status'].setValue(data.status);
          },
          label: "Edit"
        },
        minWidth: 150,
      },
    ];
    this.formGroup.get('start_date')?.valueChanges.subscribe((value) => {
      this.formGroup.get('end_date')?.updateValueAndValidity();
    })
    this.getTendersList();
  }

  ngOnInit(): void {
  }
  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getTendersList();
  }

  getTendersList() {
    this.spinner.show();
    this.aapi.getTenders().subscribe((res) => {
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
         
          const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          this.rowData = activeRecords;
          this.rowData.forEach((ele: any) => {
            if (ele.start_date) {
              ele.sDate = this.formatDate(ele.start_date); // Format and store start date
            }
            if (ele.end_date) {
              ele.eDate = this.formatDate(ele.end_date); // Format and store end date
            }
            // ele.sDate = ele.start_date.slice(0,10);
            // ele.eDate = ele.end_date.slice(0,10);
          });
          console.log(this.rowData, "tendersList");
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });

  }

  // getTendersList() {
  //   this.spinner.show();
  //   this.aapi.getTenders().subscribe((res) => {
  //     setTimeout(() => {
  //       this.spinner.hide();
  //       if (res.status) {
  //         // Filter out records where status is "active"
  //         const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
  //         // Store formatted date values
  //         activeRecords.forEach((ele: any) => {
  //           if (ele.start_date) {
  //             ele.sDate = this.formatDate(ele.start_date); // Format and store start date
  //           }
  //           if (ele.end_date) {
  //             ele.eDate = this.formatDate(ele.end_date); // Format and store end date
  //           }
  //         });
  
  //         // Assign filtered and formatted records to rowData
  //         this.rowData = activeRecords;
  
  //         console.log(this.rowData, "tendersList");
  //       } else if (res.status == 'fail') {
  //         this.notifyService.showError('Failed', res.message);
  //       }
  //     }, 400);
  //   });
  // }
  

  formatDate(date: string) {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    return formattedDate;
  }

  onSubmit(formData: any) {
    this.submitted = true;
    this.button = "Submit";
    if (this.formGroup.invalid) return;
    this.spinner.show();
    console.log(formData, "---------------------------");
    this.aapi.saveTenders(formData).subscribe((res) => {
      this.spinner.hide();
      this.submitted = false;
      console.log(res);

      if (res.status) {
        this.getTendersList();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['title'].setValue('');
        this.formGroup.controls['discription'].setValue('');
        this.formGroup.controls['start_date'].setValue('');
        this.formGroup.controls['end_date'].setValue('');
        this.formGroup.controls['status'].setValue('ACTIVE');
        this.formGroup.controls['tender_link'].setValue('');
        this.len = null;
        this.notifyService.showSuccess('Success', res.message);

      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }

  dlength: any = '5000';
  len: any;

  discriptionlength() {
    let discription = this.formGroup.controls['discription'].value;
    this.len = this.dlength - discription.length;
  }
  lengthReset() {
    this.len = null;
  }
}

