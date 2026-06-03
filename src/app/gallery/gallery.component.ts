import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {

  constructor(
    public aapi:AdminApiService, private spinner:SpinnerService,
  ) { 
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    this.loadGallery();
  }

  ngOnInit(): void {

    
  }
  // commit

  // selectedCategory:any;
  gallary:any = [];

  loadGallery(){
    this.aapi. getGalleryList().subscribe((r)=>{
   if(r.status){
     this.gallary = r.response//?.filter((item: any) => item.fileType == "IMAGE");
     console.log(r,"Uploads");
   }
 });
}
  // filesList:any = [];
  // loadGalleryCategory(){
  //   this.aapi. getGalleryList().subscribe((res)=>{
  //       if(res.status){
  //           this.categories = res.response;
  //           if(this.categories.length > 0){
  //             this.selectedCategory = this.categories[0].id;
  //             this.aapi.getUploadsByCategory(this.selectedCategory).subscribe((r)=>{
  //               if(r.status){
  //                 this.filesList = r.response;
  //               }
  //             })

  //           }

  //           console.log(res,"Category", this.categories);
  //       }
  //   });
  // }
 


}
