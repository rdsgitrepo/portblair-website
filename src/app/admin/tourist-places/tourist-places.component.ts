import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ColDef } from 'ag-grid-community/dist/lib/entities/colDef';
import { AdminApiService } from 'src/app/admin-api.service';
import { FileUploadService } from 'src/app/file-upload.service';
import { NotificationService } from 'src/app/notification.service'; import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { ImageCellRendererComponent } from 'src/app/ui-comp/image-cell-renderer/image-cell-renderer.component';
import Swal from 'sweetalert2';

declare var $: any;
@Component({
  selector: 'app-tourist-places',
  templateUrl: './tourist-places.component.html',
  styleUrls: ['./tourist-places.component.css']
})
export class TouristPlacesComponent implements OnInit {

  buttonName:any = "Submit";
  formGroup: FormGroup;
  gridApi: any;
  gridColumnApi: any;
  rowData: any=[];
  columnDefs: ColDef[];
  submitted = false;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
    imgCellRenderer: ImageCellRendererComponent
  };
  editedCellData: any;
  selectedValue:any ="";
  selectedimages: any;
  modeldisplay: any;
  photoList: any = [];
  formData: any;
  imagelist: any;
  id = 0;

  constructor( 
    private router: Router,
    private formBuilder: FormBuilder,
    public aapi: AdminApiService,
    private notifyService: NotificationService,
    private spinner:SpinnerService,
    private uploadService:FileUploadService,) {

    this.formGroup = this.formBuilder.group({
      id: 0,
      placename: ['', [Validators.required]],
      title: ['', [Validators.required]],
      description:  ['', [Validators.required]],
      photo: ['', [Validators.required]],
      latitude: ['', [Validators.required]],
      longitude: ['', [Validators.required]],
      status: '',

    });
    this.columnDefs = [
     { headerName: 'S.No', valueGetter: "node.rowIndex+1",
      sortable: true,
      filter: true,
      width: 150},
      { headerName: 'Place Name', field: 'placename', sortable: true, filter: true,width:300},
      { headerName: 'title', field: 'title', sortable: true, filter: true, editable: true,width:600},
      // { headerName: 'description', field: 'description', sortable: true, filter: true, editable: true,width:300},
      // { headerName: 'Latitude', field: 'latitude', sortable: true, filter: true },
      // { headerName: 'Longitude', field: 'longitude', sortable: true, filter: true},
      { headerName: 'Status', field: 'status', sortable: true, filter: true, editable: true },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data,"check");
            window.scroll(0,0);
            this.buttonName = "Update";
            let data = field.data;
            this.editedCellData = field;
            this.id = data.id;
            this.D['id'].setValue(data.id);
            this.D['placename'].setValue(data.placename);
            this.D['title'].setValue(data.title);
            this.D['description'].setValue(data.description);
            this.D['latitude'].setValue(data.latitude);
            this.D['longitude'].setValue(data.longitude);
            this.selectedValue=data.status;
            this.formGroup.controls['status'].setValue(this.selectedValue);
            // this.D['photo'].setValue(data.photo);
            // this.selectedValue=data.status;
            // this.selectedValue='';
            this.photoList =field.data.photo.split(',');
            console.log(this.photoList,"@ Phtos at edit");
          
          },
          label: "Edit"
        },
        minWidth: 150,
        
      },

      {
        headerName: 'Images',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field?.data?.photo,"check");
            this.modeldisplay = field.data;
            let arr:any = []
            arr  = field.data.photo.split(',');
            
             console.log(arr,"@@ Array of Photos",this.modeldisplay);
             this.imagelist = arr;

             setTimeout(()=>{
              $("#myModal").modal("show");
             },800);
             this.selectedValue='';

          //  this.opentour(field?.data?.id);
            },
            label:"View"
          } ,
          minWidth: 150,
        },
    ];
     this.loadList();
    
  }

  closeModal(){
    $("#myModal").modal("hide")
  }


  // tour:any;
  // opentour(id:any){
  //   console.log(id,"id check");
  // let tourid=id;
  // this.aapi.gettourist().subscribe((res:any) =>
  // {
  //   if(res.status){
  //     this.tour =res.response;
  //     this.tour.forEach((ele:any) =>{
  //       if (ele.id ==tourid){
  //         // this.modeldisplay = ele;
  //       }
  //     })
  //   }
  // })
  // console.log(this.modeldisplay,"this.tourismElement");

  // }
  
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
 
  newRowData:any
  loadList() {
   this.spinner.show();
    this.aapi.gettourist().subscribe((res) => {
       console.log(res, "load data");
       setTimeout(() => {
        this.spinner.hide();
      if (res) {
        const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
        this.rowData = activeRecords;
        // this.newRowData = res.response;
        console.log(this.rowData,"rowdata checck-------");
        this.gridApi.setRowData(this.rowData);
      } else if (res == 'fail') {
        this.notifyService.showError('Failed', res.message);
      }
       },400);
    });
  }
  // newRowData:any
  // loadList() {
  //   this.spinner.show();
  //   this.aapi.gettourist().subscribe((res) => {
  //     console.log(res, "load data");
  //     setTimeout(() => {
  //       this.spinner.hide();
  //       if (res && res.status) {
  //         // Filter out records where status is "active"
  //         const activeRecords = res.response.filter((record: any) => record.status == 'ACTIVE');
          
  //         // Assign filtered records to rowData property of ag-Grid
  //         this.rowData = activeRecords;
          
  //         // Optionally, if you're using ag-Grid API
  //         // this.gridApi.setRowData(this.rowData);
          
  //         console.log(this.rowData, "rowdata check");
  //       } else if (res && res.status == 'fail') {
  //         this.notifyService.showError('Failed', res.message);
  //       }
  //     }, 400);
  //   });
  // }
  
  uploadedFile:any;
  onPhotoChange = async ($event: Event) => {
    const target = $event.target as HTMLInputElement;
    const files: FileList | null = target.files;
    const uploadedFiles = [];

    if(files)
    for(let i=0; i<files.length; i++){
      const file: File = files[i];
      console.log(file);
  
      const uploadedFile = await this.uploadService.convertToBase64(file);
      uploadedFiles.push(uploadedFile);
    }
    
    this.uploadedFile = uploadedFiles;
    console.log(this.uploadedFile,"@@@@@@@@");
  };

  deletePhotoFromupload(ind:any){
    this.uploadedFile.splice(ind,1);
  }


  deletePhotoFromList(ind: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to delete this photo. This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        // User clicked the "Yes, delete it!" button
        this.photoList.splice(ind, 1);
        
        // Show a success message
        Swal.fire(
          'Deleted!',
          'The photo has been deleted.',
          'success'
        );
      }
    });
  }




  onSubmit(formData: any) {
    
    formData.status = this.selectedValue;
    formData.oldAttachment = this.photoList;
    console.log("check",formData)
    this.submitted = true;
    console.log("check",formData)
     this.selectedimages= JSON.stringify(this.uploadedFile);
    formData.attachment = this.uploadedFile;
    console.log(formData, "---Form group");

    if (this.formGroup.invalid) return;
    console.log(formData, "---Form group");
    this.spinner.show();

    this.aapi.savetourist(formData).subscribe((res) => {
      console.log(res, "save response");
      this.buttonName = "Submit";
      setTimeout(() => {
       this.spinner.hide();
      if (res) {
        this.submitted = false;
        this.loadList();
        // this.formGroup.reset();
        this.D['id'].setValue(0);
        this.D['placename'].setValue("");
        this.D['title'].setValue("");
        this.D['description'].setValue("");
        this.D['latitude'].setValue("");
        this.D['longitude'].setValue("");
        this.D['photo'].setValue("");
        this.D['status'].setValue("");
        this.len = null;
        this.selectedValue='';
        this.photoList = [];
        this.uploadedFile=[];
      
        
      
        // this.selectedValue.role.setValue("");
        this.notifyService.showSuccess('Success', res.message);
      } else if (!res) {
        this.notifyService.showError('Failed', res.message);
      }
    },400);

    });
  }


  dlength:any = '5000';
  len:any;

  discriptionlength(){
    let discription = this.formGroup.controls['description'].value;
    this.len = this.dlength -  discription.length;
  }
  lengthReset(){
    this.len = null;
  }


  // }

  // deleteFile(photoId:any,ind:any){
  //   this.spinner.show();
  //   if(confirm("Are you sure to Delete")){  
  //     // this.fileList = this.fileList.filter((ele:any)=>{return ele.id == photoId});      
  //     this.photoList.splice(ind,1);
  //     this.aapi.deleteFile(photoId).subscribe((res)=>{
        
  //         if(res.status){
  //           this.spinner.hide();
  //           // this.fileList = res.response;
  //         }
  //     });
  //   }
    
  // }

}

// { headerName: 'Status', field: 'status', sortable: true, filter: true, editable: true,cellStyle: { 'padding-top': '50px'}, },