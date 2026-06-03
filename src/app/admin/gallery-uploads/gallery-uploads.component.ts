import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscriber } from 'rxjs';
import { AdminApiService } from 'src/app/admin-api.service';
import { FileUploadService } from 'src/app/file-upload.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
@Component({
  selector: 'app-gallery-uploads',
  templateUrl: './gallery-uploads.component.html',
  styleUrls: ['./gallery-uploads.component.css']
})
export class GalleryUploadsComponent implements OnInit {

  // fileName = '';
  // file:any = '';

  fileList: any = [];
  selectedCategory: any = "";
  selectedType: any = "";

  galleryForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public aapi: AdminApiService,
    private uploadService: FileUploadService,
    private notifyService: NotificationService,
    // private spinner: SpinnerVisibilityService,
    private spinner: SpinnerService,

  ) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);

    this.galleryForm = this.fb.group({
      id: 0,
      // fileName:['',Validators.required],
      attachment: '',
      fileType: 'IMAGE',
      // description:['',Validators.required],
      // type:"",

      status: 'ACTIVE'
    });

    this.loadUploadedFiles();
    this.loadGalleryCategory();

  }

  ngOnInit(): void {
  }

  get f() {
    return this.galleryForm.controls;
  }



  loadUploadedFiles() {
    this.spinner.show();
    this.aapi.getAllFiles().subscribe((res) => {
      if (res.status) {
        this.spinner.hide();
        this.fileList = res.response;
        console.log(this.fileList, "-- Files Uploaded")
      }
    });
  }

  categoryList: any = [];
  loadGalleryCategory() {
    this.aapi.getGalleryCategory().subscribe((res) => {
      // this.spinner.show();
      if (res.status) {
        // this.spinner.hide();
        this.categoryList = res.response;
        console.log(res, "Category", this.categoryList);
      }
    });
  }

  getUploadsByCategory() {
    this.spinner.show();
    this.aapi.getUploadsByCategory(this.selectedCategory).subscribe((res) => {
      if (res.status) {
        this.fileList = res.response;
        setTimeout(() => {
          this.spinner.hide();
        }, 400);
      }
    })
  }
  photoSubmit = false;
  uploadedFile: any = [];

  // onPhotoChange = async ($event: Event) => { 
  //   const target = $event.target as HTMLInputElement;
  //   const file: File = (target.files as FileList)[0];
  //   console.log(file);

  //   this.uploadedFile = await this.uploadService.convertToBase64(file);
  //   // this.f['attachment'].setValue('Done');
  //   console.log(this.uploadedFile,"@@@@@@@@");
  // };

  onPhotoChange = async ($event: Event) => {
    const target = $event.target as HTMLInputElement;
    const files: FileList | null = target.files;
    const uploadedFiles = [];

    if (files)
      for (let i = 0; i < files.length; i++) {
        const file: File = files[i];
        console.log(file);

        const uploadedFile = await this.uploadService.convertToBase64(file);
        uploadedFiles.push(uploadedFile);
      }

    this.uploadedFile = uploadedFiles;
    console.log(this.uploadedFile, "@@@@@@@@");
  };

  deletePhotoFromList(ind: any) {
    this.uploadedFile.splice(ind, 1);
  }


  uploadPhoto(formData: any) {

    this.photoSubmit = true;
    formData.attachment = this.uploadedFile;
    // formData.category = {id:this.selectedCategory};
    console.log(this.galleryForm.value, " = = Upload Photo", formData);
    // if((this.uploadedFile.length == 0) || this.selectedCategory == '') return;
    if ((this.uploadedFile.length == 0)) return;
    if (this.galleryForm.invalid) return;
    this.spinner.show();
    this.aapi.uploadFile(formData).subscribe((res) => {
      // console.log(res,"-- Photo uploaded");
      // this.spinner.hide();
      if (res.status) {
        // return res.response
        this.photoSubmit = false;
        let pl: any = [];
        pl = res.response;
        // this.fileList.concat(res.response); 
        this.fileList = [...this.fileList, ...pl];
        console.log(res, "-- Photo uploaded", this.fileList);
        this.galleryForm.reset();
        this.f['id'].setValue(0);
        this.uploadedFile = [];
        // this.selectedCategory = "";        
        this.notifyService.showSuccess('Success', "Successfully Uploaded!");
        this.spinner.hide();
      }

    });

  }

  deleteFile(photoId: any, ind: any) {
    this.spinner.show();
    if (confirm("Are you sure to Delete")) {
      // this.fileList = this.fileList.filter((ele:any)=>{return ele.id == photoId});      
      this.fileList.splice(ind, 1);
      this.aapi.deleteFile(photoId).subscribe((res) => {

        if (res.status) {
          this.spinner.hide();
          // this.fileList = res.response;
        }
      });
    }

  }

}
