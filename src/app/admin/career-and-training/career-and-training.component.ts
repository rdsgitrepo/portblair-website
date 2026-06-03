import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { FileUploadService } from 'src/app/file-upload.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { ImageCellRendererComponent } from 'src/app/ui-comp/image-cell-renderer/image-cell-renderer.component';

@Component({
  selector: 'app-career-and-training',
  templateUrl: './career-and-training.component.html',
  styleUrls: ['./career-and-training.component.css']
})
export class CareerAndTrainingComponent implements OnInit {
  submitted: any;
  formGroup: FormGroup;
  button: string = "Submit";
  columnDefs: ColDef[];
  rowData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    imageCellRenderer:ImageCellRendererComponent
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;
  selectedDateTime: any = [];
  editdata:any;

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
      description: [''],
      start_date:  ['', [Validators.required]],
      end_date:    ['', [Validators.required]],
      department: [''],
      link: ['', [Validators.required]],
      status: [''],
       photo: [''],

    });

    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id', sortable: true, filter: true, width: 200 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true, width: 600 },
      { headerName: 'photo ', field: 'photo', autoHeight:true, cellRenderer:'imageCellRenderer', type: 'CAREAR', sortable: true, filter: true, width:250},
      { headerName: 'Description', field: 'description', sortable: true, filter: true, editable: true, width: 400 },
      { headerName: 'Department', field: 'department', sortable: true, filter: true, editable: true, width: 400 },
      { headerName: 'Start Date', field: 'sDate', sortable: true, filter: true },
      { headerName: 'End Date ', field: 'eDate', sortable: true, filter: true },
      // { headerName: 'Career Link', field: 'link', sortable: true,
      //   cellRenderer:function(params:any){
      //    return '<a href="'+params.value+'" target="_blank"/> INVESTMENT LINK....                                                                                                                </a>'
      //   } },
      { headerName: 'Status', field: 'status', sortable: true, filter: true, width: 150 },

      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            this.button = "Update";
            let data = field.data;
            console.log(data)
            this.editdata = data.photo;
            let stdate=data.start_date?data.start_date.slice(0,10):"";
            let endate=data.start_date?data.start_date.slice(0,10):"";
            this.editedCellData = field;
            const startDate = new Date(data.start_date);
            const endDate = new Date(data.end_date);
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title);
            // this.formGroup.controls['start_date'].setValue(startDate.toISOString().slice(0, 16));
            // this.formGroup.controls['end_date'].setValue(endDate.toISOString().slice(0, 16));
            this.formGroup.controls['start_date'].setValue(stdate);
            this.formGroup.controls['end_date'].setValue(endate);
            this.formGroup.controls['status'].setValue(data.status);
            this.formGroup.controls['link'].setValue(data.link);
            this.formGroup.controls['description'].setValue(data.description);
            this.formGroup.controls['department'].setValue(data.department);
            this.formGroup.controls['photo'].setValue(data.photo);

            window.scroll(0,0);
          },
          label: "Edit"
        },
        minWidth: 100,
      },
      
    ];
    this.formGroup.get('start_date')?.valueChanges.subscribe((value) => {
      this.formGroup.get('end_date')?.updateValueAndValidity();
    })
    this.getCareerList();
  }
  ngOnInit(): void {
  }
  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getCareerList();
  }

  dlength: any = "5000"
  len: any;

  descriptionLength() {
    let description = this.formGroup.controls['description'].value;
    this.len = this.dlength - description.length;
    console.log(description, description.length);

  }
  lengthReset() {
    this.len = null;
  }

  // getCareerList() {
  //   this.spinner.show();
  //   this.aapi.getCareerAndTraining().subscribe((res: any) => {
  //     setTimeout(() => {
  //       this.spinner.hide();
  //       if (res.status) {
  //         this.rowData = res.response;
  //         this.rowData.forEach((ele: any) => {
  //           if (ele.start_date) {
  //             ele.sDate = this.formatDate(ele.start_date); // Format and store start date
  //           }
  //           if (ele.end_date) {
  //             ele.eDate = this.formatDate(ele.end_date); // Format and store end date
  //           }
  //           // ele.sDate = ele.start_date.slice(0,10);
  //           // ele.eDate = ele.end_date.slice(0,10);
  //         });
  //         // this.rowData.forEach((ele:any) => {
  //         //   ele.sDate = ele.start_date.slice(0,10);
  //         //   ele.eDate = ele.end_date.slice(0,10);
  //         // });
  //         console.log(this.rowData, "tendersList");
  //       } else if (res.status == 'fail') {
  //         this.notifyService.showError('Failed', res.message);
  //       }
  //     }, 400);
  //   });

  // }

  
  getCareerList() {
    this.spinner.show();
    this.aapi.getCareerAndTraining().subscribe((res: any) => {
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          // Filter out records where status is "active"
          const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
          // Store formatted date values
          activeRecords.forEach((ele: any) => {
            if (ele.start_date) {
              ele.sDate = this.formatDate(ele.start_date); // Format and store start date
            }
            if (ele.end_date) {
              ele.eDate = this.formatDate(ele.end_date); // Format and store end date
            }
          });
  
          // Assign filtered and formatted records to rowData
          this.rowData = activeRecords;
  
          console.log(this.rowData, "careerList");
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });
  }
  

  formatDate(date: string) {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    return formattedDate;
  }

  uploadedFile:any;
  onPhotoChange = async ($event: Event) => {
    const target = $event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    console.log(file);
    this.uploadedFile = await this.uploadService.convertToBase64(file);
    console.log(this.uploadedFile,"@@@@@@@@");
  };

  onSubmit(formData: any) {
    console.log("before")
    this.submitted = true;
    formData.photo = this.uploadedFile;
    formData.editedPhoto = this.editdata;
    this.button = "Submit";
    if (this.formGroup.invalid) return;
    console.log(formData, "---------------------------");
    this.aapi.SaveCareerAndTraining(formData).subscribe((res: any) => {
      this.submitted = false;
      console.log(res);

      if (res.status) {
        this.getCareerList();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['title'].setValue('');
        this.formGroup.controls['description'].setValue('');
        this.formGroup.controls['department'].setValue('');
        this.formGroup.controls['start_date'].setValue('');
        this.formGroup.controls['end_date'].setValue('');
        this.formGroup.controls['status'].setValue('ACTIVE');
        this.formGroup.controls['link'].setValue('');
        this.len = null;
        this.formGroup.controls['photo'].setValue('');
        this.notifyService.showSuccess('Success', res.message);
      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }


}
