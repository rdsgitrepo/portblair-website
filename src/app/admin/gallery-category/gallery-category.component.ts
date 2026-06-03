import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { FileUploadService } from 'src/app/file-upload.service';
import { LoadingService } from 'src/app/loading.service';
import { NotificationService } from 'src/app/notification.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { ImageCellRendererComponent } from 'src/app/ui-comp/image-cell-renderer/image-cell-renderer.component';
// import { SpinnerVisibilityService } from 'ng-http-loader';
import { SpinnerService } from 'src/app/spinner.service';
@Component({
  selector: 'app-gallery-category',
  templateUrl: './gallery-category.component.html',
  styleUrls: ['./gallery-category.component.css']
})
export class GalleryCategoryComponent implements OnInit {
  editdata:any;
  submit = false;
  buttonName:any = "Submit";
  columnDefs: ColDef[];
  rowData: any;
  galleryCategoryForm:FormGroup;
  private gridApi: any;
  private gridColumnApi: any;
  editedCellData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    imageCellRenderer:ImageCellRendererComponent
  };
  constructor( public aapi:AdminApiService,private router:Router, public loading:LoadingService,
    private uploadService:FileUploadService, private notifyService: NotificationService, private spinner:SpinnerService,
    private fb:FormBuilder) { 
      this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
      this.galleryCategoryForm = this.fb.group({
        id:0,
        title:['',Validators.required],
        photo:[''],
        status:'ACTIVE'
      });
      this.columnDefs = [
        {
          headerName: 'S.No',
          valueGetter:"node.rowIndex+1",
          field: 'id',
          sortable: true,
          filter: true,
          cellStyle: { 'padding-top': '50px'},
          width:150
        },
        { headerName: 'title ', field: 'title',  cellStyle: { 'padding-top': '50px'}, sortable: true, filter: true, editable: true, width:900},
        { headerName: 'photo ', field: 'photo', autoHeight:true, cellRenderer:'imageCellRenderer', type:'CATEGORY', sortable: true, filter: true, width:300},
        { headerName: 'Status ', field: 'status',  cellStyle: { 'padding-top': '50px'},  sortable: true, filter: true, editable: true, width:300},

        {
          headerName: 'Action',
          cellRenderer: 'btnCellRenderer',
          cellStyle: { 'padding-top': '50px'},
          cellRendererParams: {
            clicked: (field: any) => {
              console.log(field.data,"ssssssss");
              window.scroll(0,0);
              let data = field.data;
              this.editdata = data.photo;
              // this.editedCellData = field;
              this.buttonName = "Update";
              this.galleryCategoryForm.controls['id'].setValue(data.id);
              this.galleryCategoryForm.controls['title'].setValue(data.title);
              // this.galleryCategoryForm.controls['photo'].setValue(data.photo);
              this.galleryCategoryForm.controls['status'].setValue(data.status);
            },
            label:"Edit"
          },
          minWidth: 200,
        },
      ];
      this.loadList();
    
    }
  
  ngOnInit(): void {}
    onGridReady(params: any) {
      this.gridApi = params.api;
      this.gridColumnApi = params.gridColumnApi;  
  }

get f(){
  return this.galleryCategoryForm.controls;
}
  loadList() {
     this.spinner.show();
    this.aapi.getGalleryCategory().subscribe((res) => {
      console.log(res,"sssssss");
      setTimeout(() => {
         this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          this.gridApi.setRowData(this.rowData);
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
    this.submit = true;
    formData.photo = this.uploadedFile;
    formData.editedPhoto =  this.editdata ;
    if(!this.uploadedFile && !this.editdata) return;

    // if(formData.photo == undefined){
    //   formData.editedPhoto =  this.editdata.photo;
    //   console.log(formData.photo,'prevphoto');
    // }
    console.log(formData,"ddddd");
     if(this.galleryCategoryForm.invalid) return;
    
    // this.spinner.show();
    this.spinner.show();
    this.aapi.SaveGalleryCategory(formData).subscribe((res) => {
      console.log(res);
       this.submit = false;
       this.buttonName = "Submit";
       this.editdata = null;
       this.loadList();
      setTimeout(() => {
         this.spinner.hide();
        if (res.status) {
          this.galleryCategoryForm.controls['id'].setValue(0);
           this.galleryCategoryForm.controls['title'].setValue('');
           this.galleryCategoryForm.controls['photo'].setValue('');
          this.galleryCategoryForm.controls['status'].setValue('ACTIVE');
          this.notifyService.showSuccess('Success', res.message);
          
        } else if (!res.status) {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });
  }

}

