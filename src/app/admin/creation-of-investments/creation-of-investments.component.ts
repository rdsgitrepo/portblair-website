import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { FileUploadService } from 'src/app/file-upload.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';

@Component({
  selector: 'app-creation-of-investments',
  templateUrl: './creation-of-investments.component.html',
  styleUrls: ['./creation-of-investments.component.css']
})
export class CreationOfInvestmentsComponent implements OnInit {
  submitted: any;
  formGroup: FormGroup;
  button: string = "Submit";
  columnDefs: ColDef[];
  rowData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    // imageCellRenderer:ImageCellRendererComponent
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;

  constructor(private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private spinner: SpinnerService,
    private notifyService: NotificationService,
    private uploadService: FileUploadService,
    private datePipe: DatePipe) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);
    this.formGroup = this.formBuilder.group({
      id: 0,
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      // start_date:  ['', [Validators.required]],
      // end_date:    ['', [Validators.required]],
      investmentlink: ['', [Validators.required]],
      status: ['ACTIVE'],
      // photo:       ['', [Validators.required]],

    });

    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 150 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true, width: 600 },
      // { headerName: 'photo ', field: 'photo', autoHeight:true, cellRenderer:'imageCellRenderer', sortable: true, filter: true, width:250},
      { headerName: 'Description', field: 'description', sortable: true, filter: true, editable: true, width: 400 },
      // { headerName: 'Start Date', field: 'sDate', sortable: true, filter: true },
      // { headerName: 'End Date ', field: 'eDate', sortable: true, filter: true },
      // { headerName: 'Investment Link', field: 'investmentlink', sortable: true,
      //   cellRenderer:function(params:any){
      //    return '<a href="'+params.value+'" target="_blank"/> INVESTMENT LINK....                                                                                                                </a>'
      //   } },
      { headerName: 'Status', field: 'status', sortable: true, filter: true },

      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            window.scroll(0,0);
            this.button = "Update";
            let data = field.data;
            // let stdate=data.start_date.slice(0,10);
            // let endate=data.start_date.slice(0,10);
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title);

            // this.formGroup.controls['start_date'].setValue(stdate);
            // this.formGroup.controls['end_date'].setValue(endate);
            this.formGroup.controls['status'].setValue(data.status);
            this.formGroup.controls['investmentlink'].setValue(data.investmentlink);
            this.formGroup.controls['description'].setValue(data.description);
            // this.formGroup.controls['photo'].setValue(data.photo);

          },
          label: "Edit"
        },
        minWidth: 150,
      },
    ];
    this.getInvestmentList();
  }

  ngOnInit(): void {
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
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

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getInvestmentList();
  }

  getInvestmentList() {
    this.spinner.show();
    this.aapi.getinvestmentslist().subscribe((res: any) => {
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          // this.rowData.forEach((ele:any) => {
          //   ele.sDate = ele.start_date.slice(0,10);
          //   ele.eDate = ele.end_date.slice(0,10);
          // });
          console.log(this.rowData, "tendersList");
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });

  }

  // uploadedFile:any;
  // onPhotoChange = async ($event: Event) => {
  //   const target = $event.target as HTMLInputElement;
  //   const file: File = (target.files as FileList)[0];
  //   console.log(file);
  //   this.uploadedFile = await this.uploadService.convertToBase64(file);
  //   console.log(this.uploadedFile,"@@@@@@@@");
  // };

  onSubmit(formData: any) {
    this.submitted = true;
    // formData.photo = this.uploadedFile;
    this.button = "Submit";
    if (this.formGroup.invalid) return;
    console.log(formData, "---------------------------");
    this.aapi.saveinvestments(formData).subscribe((res: any) => {
      this.submitted = false;
      console.log(res);

      if (res.status) {
        this.getInvestmentList();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['title'].setValue('');
        this.formGroup.controls['description'].setValue('');
        // this.formGroup.controls['start_date'].setValue('');
        // this.formGroup.controls['end_date'].setValue('');
        this.formGroup.controls['status'].setValue('ACTIVE');
        this.formGroup.controls['investmentlink'].setValue('');
        this.len = null;
        // this.formGroup.controls['photo'].setValue('');
        this.notifyService.showSuccess('Success', res.message);

      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }
}
