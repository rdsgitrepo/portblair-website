import { Injectable } from '@angular/core';
import { AdminApiService } from './admin-api.service';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {

  constructor(
      private aapi:AdminApiService
  ) { }


  async convertToBase64(file: File) {
    const base64 = await this.readFile(file);
    return base64;
  }
  
  readFile(file: File) {
    return new Promise<string>((resolve, reject) => {
      const filereader = new FileReader();
      filereader.readAsDataURL(file);
  
      filereader.onload = () => {
        resolve(filereader.result as string);
      };
      filereader.onerror = (error) => {
        reject(error);
      };
    });
  }

  // uploadPhoto(data:any){
  //   console.log(" = = Upload Photo");
  //   let Obj:any = {
  //     attachment:data,
  //     fileName:"XYZ",
  //     status:'ACTIVE',
  //   }   

  //   this.aapi.uploadFile(Obj).subscribe((res)=>{
  //     console.log(res,"-- Photo uploaded");
  //       if(res.status){
  //         return res.response
          
  //       }
  //   });

  // }


}
