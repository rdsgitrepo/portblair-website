import { Component, OnInit } from '@angular/core';
import { ColDef } from 'ag-grid-community';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { FileUploadService } from 'src/app/file-upload.service';
import { ImageCellRendererComponent } from 'src/app/ui-comp/image-cell-renderer/image-cell-renderer.component';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-board-of-directors',
  templateUrl: './board-of-directors.component.html',
  styleUrls: ['./board-of-directors.component.css']
})
export class BoardOfDirectorsComponent implements OnInit {

  editdata:any;
  buttonName:any = "Submit";
  formGroup: FormGroup;
  gridApi: any;
  gridColumnApi: any;
  rowData: any;
  columnDefs: ColDef[];
  submitted = false;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    imgCellRenderer: ImageCellRendererComponent
  };
  editedCellData: any;
  selectedValue:any ="";
  status:any="";
  // submitorupdate:any = 'j';


  constructor( 
    private router: Router,
    private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private notifyService: NotificationService,private spinner:SpinnerService,
    private uploadService:FileUploadService,) {

    this.formGroup = this.formBuilder.group({
      id: 0,
      name: ['', [Validators.required]],
      designation: ['', [Validators.required]],
      role: '',
      photo: [''],
      status: 'ACTIVE',

    });
    this.columnDefs = [
     { headerName: 'S.No', valueGetter: "node.rowIndex+1",
      sortable: true,
      filter: true,
      width: 150,cellStyle: { 'padding-top': '50px'},},
      { headerName: 'Name', field: 'name', sortable: true, filter: true,width:450,cellStyle: { 'padding-top': '50px'},},
      { headerName: 'Designation', field: 'designation', sortable: true, filter: true, editable: true,width:350,cellStyle: { 'padding-top': '50px'}, },
      { headerName: 'Role', field: 'role', sortable: true, filter: true, editable: true,width:200,cellStyle: { 'padding-top': '50px'},},
      { headerName: 'Status', field: 'status', sortable: true, filter: true, editable: true,width:100,cellStyle: { 'padding-top': '50px'},},
      { headerName: 'Photo',field: 'photo',cellRenderer:'imgCellRenderer', type: 'BOARD_OF_DIRECTORS',autoHeight:true, },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellStyle: { 'padding-top': '50px'},
        cellRendererParams: {
          clicked: (field: any) => {
            window.scroll(0,0);
            console.log(field.data,"check");
            this.buttonName = "Update";
            let data = field.data;
            this.editdata = data.photo;
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['name'].setValue(data.name);
            this.formGroup.controls['designation'].setValue(data.designation);
            this.selectedValue=data.role;
            this.formGroup.controls['role'].setValue(this.selectedValue);
            this.status=data.status;
            this.formGroup.controls['status'].setValue(this.status);    
            this.formGroup.controls['photo'].setValue(data.photo);
            // this.submitorupdate = "update";
            this.selectedValue='';
            this.status='';
            
          },
          label: "Edit"
        },
        minWidth: 150,
        
      },
      
    ];
     this.loadList();
    
  }


  get D(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }
  ngOnInit(): void {
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.loadList();

  }
  
  // loadList() {
  //   this.spinner.show();
  //   this.aapi.getdirectors().subscribe((res) => {
  //      console.log(res, "load data");
  //      setTimeout(() => {
  //      this.spinner.hide();
  //     if (res.status) {
  //       this.rowData = res.response;
  //       // this.gridApi.setRowData(this.rowData);
  //     } else if (res.status == 'fail') {
  //       this.notifyService.showError('Failed', res.message);
  //     }
  //      },400);
  //   });
  // }

  loadList() {
    this.spinner.show();
    this.aapi.getdirectors().subscribe((res) => {
      console.log(res, "load data");
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          // Filter out records where status is "active"
          // const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
          // Assign filtered records to rowData property of ag-Grid
          this.rowData = res.response;
  
          // Optionally, if you're using ag-Grid API
          // this.gridApi.setRowData(this.rowData);
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });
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
    formData.role = this.selectedValue;
    console.log("check",formData)
    formData.status = this.status;
    console.log("status",formData)
    this.submitted = true;
    console.log("check",formData)
    formData.photo = this.uploadedFile;
    formData.editedPhoto = this.editdata;
    console.log(formData, "---Form group");
    
     if (this.formGroup.invalid) return;
    //console.log(formData, "---Form group");
    this.spinner.show();

    this.aapi.savedirectors(formData).subscribe((res) => {
      console.log(res, "save response");
      this.buttonName = "Submit";
      setTimeout(() => {
      this.spinner.hide();
      if (res.status) {
        this.submitted = false;
        this.loadList();
        
        this.D['id'].setValue(0);
        this.D['name'].setValue("");
        this.D['designation'].setValue("");
        this.D['role'].setValue("");
        this.selectedValue='';
        this.status='';
        this.D['photo'].setValue("");
        // this.uploadedFile = "";
       
        this.notifyService.showSuccess('Success', res.message);
      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
    },400);

    });
  }

}


