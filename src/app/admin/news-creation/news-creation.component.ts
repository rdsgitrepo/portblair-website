import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { FileUploadService } from 'src/app/file-upload.service';
import { ImageCellRendererComponent } from 'src/app/ui-comp/image-cell-renderer/image-cell-renderer.component';

@Component({
  selector: 'app-news-creation',
  templateUrl: './news-creation.component.html',
  styleUrls: ['./news-creation.component.css']
})
export class NewsCreationComponent implements OnInit {
  selectedOption = false;
  submitted=false;
  formGroup: FormGroup;
  buttonName: string = "Submit";
  update: any;
  selectedValue: any = "";
  columnDefs: ColDef[];
  
  rowData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    imgCellRenderer: ImageCellRendererComponent
  };
  editedCellData: any;
  private gridApi: any;
  private gridColumnApi: any;
  constructor(
    private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private notifyService: NotificationService,
    private uploadService: FileUploadService,
  ) {
    this.formGroup = this.formBuilder.group({
      id: 0,
      title: ['', [Validators.required]],
      photo: ['' ],
      type: [''],
      // date: [''],
      long_description: [''],
      short_description: [''],
      // time: ['', [Validators.required]],
      status: '',
    });

    this.columnDefs = [
      { headerName: 'SL NO', valueGetter: "node.rowIndex+1", field: 'id',cellStyle: { 'padding-top': '50px'}, sortable: true, filter: true, width: 130 },
      { headerName: 'Title', field: 'title',cellStyle: { 'padding-top': '50px'}, sortable: true, filter: true, width:500},
      { headerName: 'Photo', field: 'photo', cellRenderer: 'imgCellRenderer', type:"NEWS_UPDATES", autoHeight: true,width:350 },
      // { headerName: 'Date ', field: 'Date',cellStyle: { 'padding-top': '50px'}, sortable: true, filter: true,width:200 },
      { headerName: 'Type ', field: 'type',cellStyle: { 'padding-top': '50px'}, sortable: true, filter: true,width:250 },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellStyle: { 'padding-top': '50px'},
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            window.scroll(0,0);
            this.buttonName = "Update";           
            let data = field.data;
            this.editedCellData = field;
            // let dateformat=data.date.slice(0,10);
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title);
            this.formGroup.controls['long_description'].setValue(data.long_description);
            this.formGroup.controls['short_description'].setValue(data.short_description);
            this.formGroup.controls['photo'].setValue(data.photo);
            // this.formGroup.controls['date'].setValue(dateformat);           
            this.selectedValue = data.type;
            this.formGroup.controls['type'].setValue(this.selectedValue);
            this.formGroup.controls['status'].setValue(data.status);
                      
          },
          label: "Edit"
        },
        minWidth: 150,
      },
    ];
    this.loadList();
   }

  ngOnInit(): void {
    // let date = new Date();
    // console.log(date, "Prsent time")
    // let dt = date.toISOString().slice(0, 16);
    // // Split the date string into an array
    // let parts = dt.split("T");
    // // Reorder the parts to the desired format
    // let formattedDate = parts[0] + "T" + parts[1];
    // this.f['date'].setValue(formattedDate);
    // console.log(formattedDate, "@@ Date");
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  dlength:any = '5000';
  len:any;

  longdiscription(){
    let discription = this.formGroup.controls['long_description'].value;
    this.len = this.dlength-discription.length;
  }

  lengthReset(){
    this.len = null;
  }
  
 sdlength:any = '1500';
 slen:any;
  shortdiscription(){
    let sdiscription = this.formGroup.controls['short_description'].value;
    this.slen = this.sdlength-sdiscription.length;
  }


  slengthReset(){
    this.slen = null;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.loadList();
  }

  // loadList() {
  //   this.aapi.getnewsupdate().subscribe((res) => {
  //     console.log(res, "load data");
  //     if (res.status) {
  //       this.rowData = res.response;
  //       this.rowData.forEach((ele:any) => {
  //         ele.Date = ele.date.slice(0,10);
  //         ele.eDate = ele.end_date.slice(0,10);
  //       });
  //       this.gridApi.setRowData(this.rowData);
  //     } else if (res.status == 'fail') {
  //       this.notifyService.showError('Failed', res.message);
  //     }

  //   });
  // }

  loadList() {
    this.aapi.getnewsupdate().subscribe((res) => {
      console.log(res, "load data");
      if (res.status) {
        // Filter out records where status is "active"
        const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
        
        // Set the filtered records as rowData
        this.gridApi.setRowData(activeRecords);
      } else if (res.status == 'fail') {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }
  
  
  // formatDate(date: string): string {
  //   const formattedDate = new Date(date).toLocaleDateString('en-US', {
  //     year: 'numeric',
  //     month: '2-digit',
  //     day: '2-digit'
  //   });
  //   return formattedDate;
  // }
// formatDate(date: string) {
//     const formattedDate = new Date(date).toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: 'long',
//       year: 'numeric'
//     });
//     return formattedDate;
//   }
  

  onSubmit(formData: any) {
    formData.type = this.selectedValue;
    // formData.type = this.statusValue;
    console.log(formData.type, "check")
    this.submitted = true;
    console.log("check", formData)
    formData.photo = this.uploadedFile;
    console.log(formData, "---Form group");
    if(this.formGroup.invalid) return;
  if((this.selectedValue=="")||(this.uploadedFile="")) return;
    this.aapi.savenewsupdate(formData).subscribe((res: any) => {
      console.log(res, "save response");
      this.buttonName = "Submit";
      if (res.status) {
        this.submitted = false;
        this.loadList();
        this.f['id'].setValue(0);
        this.f['title'].setValue("");
        this.f['photo'].setValue("");
        this.f['long_description'].setValue("");
        this.f['short_description'].setValue("");
        // this.f['time'].setValue("");
        this.selectedValue = '';
        this.f['type'].setValue("");
        this.f['status'].setValue('ACTIVE');
        this.len = null;
        this.slen = null;
        // this.statusValue = '';
        // this.f['status'].setValue("");
        this.notifyService.showSuccess('Success', res.message);
      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    });
  }

  uploadedFile: any;
  onPhotoChange = async ($event: Event) => {
    const target = $event.target as HTMLInputElement;
    const file: File = (target.files as FileList)[0];
    console.log(file);
    this.uploadedFile = await this.uploadService.convertToBase64(file);
    console.log(this.uploadedFile, "@@@@@@@@");
  };
 
 
}
