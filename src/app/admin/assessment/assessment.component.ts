import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { LoadingService } from 'src/app/loading.service';
import { NotificationService } from 'src/app/notification.service';
import { DatePipe } from '@angular/common';
import { Observable, Subscriber } from 'rxjs';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-assessment',
  templateUrl: './assessment.component.html',
  styleUrls: ['./assessment.component.css']
})
export class AssessmentComponent implements OnInit {

  @ViewChild('fileInput', { static: true })
  fileInput!: ElementRef;
  submitted = false;
  edit:any;
  masterZone: any;
  wardData: any;
  mohallasData: any;
  assessmentId: any;//"A-19131"
  linkedProperties: any;
  propertytypesData: any;
  propertyuseasData: any;
  roadLocationData: any;
  mohallasmohallas: any;
  rebatemasterData: any;
  floorlistData: any;
  constructionTypeData: any;
  mohallasRoadLocation: any;
  wardName: any;
  address: any;
 
  citizenId: any;
  constructionTypeId: any;
  fatherName: any;
  houseNumber: any;
  mohallaId: any;
  mohallaName: any;
  ownerName: any;
  propertyId: any;
  propertyTypeId: any;
  propertyUseAsId: any;
  roadLocationId: any;
  tax: any;
  taxRebatePercent: any;
  totalArea: any;
  wardId: any;
  zoneId: any;
  arv: any;
  taxRebate: any;
  formGroup: FormGroup;

  // frameworkComponents = {
  //   btnCellRenderer: BtnCellRendererComponent,
  // };

  //file:any;
  languageData:any;
  constructor(private api: ApiService,private formBuilder: FormBuilder,private spinner:SpinnerService,
    private router: Router,
    public loader: LoadingService,
    private notify:NotificationService,
    public datepipe: DatePipe,
    private languageDataService:GetLanguageDataService
    ) {
      this.spinner.show();
      setTimeout(() => {
        this.spinner.hide();
      },400);
      this.formGroup = this.formBuilder.group({

        citizenNamesSingleOrMultiple:['',[Validators.required]],
        assessmentType:'Renew',
        stateId:"10",
        citizenId:['',[Validators.required]],
        propertyId:['',[Validators.required]],
        ulbId:[''],
        assessmentId:"20", //AssesmentId GENERATED
        zoneId:['',[Validators.required]],
        wardId:['',[Validators.required]],
        wardName:[''],
        mohallaId:['',[Validators.required]],
        totalArea:['',[Validators.required]],
        ownerName:['',[Validators.required]],
        relation:['',[Validators.required]],
        fatherHusbandName:['',[Validators.required]],
        gender:['',[Validators.required]],
        dateOfBirth:['',[Validators.required]],
        mobile:['',[Validators.required,Validators.minLength(10)]],
        emailOptional:[''],
        houseNumber:['',[Validators.required]],
        address:['',[Validators.required]],
        landmarkOptional:[''],
        popularPropertyNameOptional:[''],
        roadLocationId:['',[Validators.required]],
        constructionTypeId:['',[Validators.required]],
        propertyTypeId:['',[Validators.required]],
        propertyUseAsId:['',[Validators.required]],
        section79DeductionAmount:['',[Validators.required]],
        section79MaintenanceCharges:['',[Validators.required]],
        section79UpkeepCharges:['',[Validators.required]],
        isUnderTaxRebate:['',[Validators.required]],
        rebateType:['',[Validators.required]],
        //dateOfAssessment:'01-01-2023',
        dateOfAssessment:['',Validators.required],
        floorDetails:['',[Validators.required]],
        file:['',[Validators.required]],



      // -------------------------------------------------------------------------
        ARV:['',[Validators.required]],
        //address:['',[Validators.required]],
        assessmentDate:['',[Validators.required]],
        // citizenId:['',[Validators.required]],
        zoneName:['',[Validators.required]],
        // zoneNameId:{id:0},
        // wardName:['',[Validators.required]],
        // wardNameId:{id:0},
        //wardId:['',[Validators.required]],
        mohallaName:['',[Validators.required]],
        // mohallaNameId:{id:0},
        constructionTypeName:['',[Validators.required]],
        //constructionTypeId:{id:0},
        fatherName:['',[Validators.required]],
        //houseNumber:['',[Validators.required]],
        // mohallaId:['',[Validators.required]],
        // ownerName:['',[Validators.required]],
        // propertyId:['',[Validators.required]],
        propertyTypeName:['',[Validators.required]],
        // propertyTypeId:{id:0},
        propertyUseAsName:['',[Validators.required]],
        roadLocationName:['',[Validators.required]],
        tax:['',[Validators.required]],
        taxRebatePercent:['',[Validators.required]],
        taxRebateType:['',[Validators.required]],
        //rebateName:['',[Validators.required]],
        


      });

    this.getLinkedProperties();
    this.getMasterZoneInformation();
    this.getWardInformation();
    this.getMasterMohallasInformation();
    this.getRoadLocationInformation();
    this.getMasterPropertytypesInformation();
    this.getMasterPropertyuseasInformation();
    this.getConstructionTypes();
    this.getMasterFloorlistmaster();
    this.getMasterRebatemasterInformation();
    this.getUlbId();

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

  }

  ngOnInit(): void {
    //this.getUlbId();

  }

  ulbIdFromService:any;
  getUlbId(){
   this.ulbIdFromService= this.api.getUldId();
  }

  getLinkedProperties() {
    this.loader.toggleLoading(true);
    this.api.getLinkedProperties(this.assessmentId).subscribe((res) => {
      if (res) {
        this.linkedProperties = res[0];
        console.log(this.linkedProperties, "linkedProperties");
        this.loader.toggleLoading(false);
      }
      else {
        this.loader.toggleLoading(false);
      }
    });
  }
  getMasterZoneInformation() {
    this.api.getMasterZone().subscribe((res) => {
      if (res) {
        this.masterZone = res;
        console.log(this.masterZone, "Zone data check");
        this.loader.toggleLoading(false);
      }
     
    });
  }

  getWardInformation() {
    this.api.getWardInfo().subscribe((res) => {
      if (res) {
        this.wardData = res;
        console.log(this.wardData, "ward data check");
      }
    });
  }
  getMasterMohallasInformation() {
    this.api.getMasterMohallas().subscribe((res) => {
      if (res) {
        this.mohallasData = res;
        console.log(this.mohallasData, "mohallas data check");
      }
    });
  }
  getRoadLocationInformation() {
    this.api.getRoadLocationsInfo().subscribe((res) => {
      if (res) {
        this.roadLocationData = res;
        console.log(this.roadLocationData, "roadLocationData data check");
      }
    });
  }

  getMasterPropertytypesInformation() {
    this.api.getMasterPropertytypes().subscribe((res) => {
      if (res) {
        this.propertytypesData = res;
        console.log(this.propertytypesData, "propertytypesData data check");
      }
    });
  }

  getMasterPropertyuseasInformation() {
    this.api.getMasterPropertyuseas().subscribe((res) => {
      if (res) {
        this.propertyuseasData = res;
        console.log(this.propertyuseasData, "propertyuseasData data check");
      }
    });
  }
  getConstructionTypes() {

    this.api.getConstructionTypes().subscribe((res) => {
      if (res) {
        this.constructionTypeData = res;
        console.log(this.constructionTypeData, "constructionTypeData data check");

      }
    });
  }

  getMasterRebatemasterInformation() {
    this.api.getMasterRebatemaster().subscribe((res) => {
      if (res) {
        this.rebatemasterData = res;
        console.log(this.rebatemasterData, "rebatemasterData data check");
      }
    });
  }

  getMasterFloorlistmaster() {
    this.api.getMasterFloorlistmaster().subscribe((res) => {
      if (res) {
        this.floorlistData = res;
        console.log(this.floorlistData, "floorlistData data check");
      }
    });
  }

  wardByZoneId:any;
  wardDataByZoneId(){
    let zoneId=this.formGroup.controls['zoneId'].value;
    console.log(zoneId,"zoneId selected");
    this.wardByZoneId = this.wardData.filter((ele:any)=>{
      if((ele.zoneId == zoneId)){
        return ele;
      }
    })
    console.log( this.wardByZoneId ,"ward by zone");
  }
  
  mohallaByZoneIdAndWardId:any;
  mohallasByWardAndZone(){
    let zoneId=this.formGroup.controls['zoneId'].value;
    let wId=this.formGroup.controls['wardId'].value;
    console.log(zoneId,wId,"zoneId selected");
    this.mohallaByZoneIdAndWardId = this.mohallasData.filter((ele:any)=>{
      if((ele.zoneId == zoneId)&&(ele.wardId == wId)){
        return ele;
      }
    })
    console.log( this.mohallaByZoneIdAndWardId ,"mohalla by ward and zone");
  }

  // wardByZoneId:any;
  // wardDataByZoneId(){
  //   let zoneId=this.formGroup.controls['zoneName'].value;
  //   console.log(zoneId,"zoneId selected");
  //   this.wardByZoneId = this.wardData.filter((ele:any)=>{
  //     if((ele.zoneId == zoneId)){
  //       return ele;
  //     }
  //   })
  //   console.log( this.wardByZoneId ,"ward by zone");
  // }
  // mohallaByZoneIdAndWardId:any;
  // mohallasByWardAndZone(){
  //   let zoneId=this.formGroup.controls['zoneName'].value;
  //   let wId=this.formGroup.controls['wardName'].value;
  //   console.log(zoneId,wId,"zoneId selected");
  //   this.mohallaByZoneIdAndWardId = this.mohallasData.filter((ele:any)=>{
  //     if((ele.zoneId == zoneId)&&(ele.wardId == wId)){
  //       return ele;
  //     }
  //   })
  //   console.log( this.mohallaByZoneIdAndWardId ,"mohalla by ward by zone");
  // }
  
get f(): { [key: string]: AbstractControl } {
  return this.formGroup.controls;
}
saveform:any;

selectedFile:any;
onFileSelected(event:any) {
  let file:File = event.target.files[0];
   this.selectedFile = file;
   console.log(this.selectedFile,"---Selected File---@@@@"); 
}

onSubmit(formData: any) {
  formData.ulbId = JSON.stringify(this.ulbIdFromService);
  console.log(formData.ulbId,"ULBID FORM");
  let uploadFile = formData.file;
  console.log(uploadFile,"-----Uploading file");
    
    let dob = this.formGroup.controls['dateOfBirth'].value;
    console.log(dob,"Date of Birth");
    formData.dateOfBirth = this.datepipe.transform(dob,"dd-MM-yyyy");
    console.log(formData.dateOfBirth,"---Date of birth");
    let doa = this.formGroup.controls['dateOfAssessment'].value;
    console.log(dob,"Date of Assessment");
    formData.dateOfAssessment = this.datepipe.transform(doa,"dd-MM-yyyy");
      formData.floorDetails = [
      {
        floorNumberId:this.formGroup.controls['floorDetails'].value,
        floorType:"1",
        coveredArea:"80",
        constructionTypeId:"1",
        procurementDate:'01-02-2022',
        multiplierRate:"1",
        multiplier:"1",
        ARV:"51840" 
      }     
      ];

      this.submitted = true;  
      console.log(formData,"form Data");
      if (this.formGroup.invalid) {
        return;
      }   
      delete formData.file;
      let obj:any = {
        'data':JSON.stringify(formData),
       'file':this.selectedFile
      }
      console.log(obj.data, obj.file,"Data", "File");
// --------------------------------------------------------------
      const formDataa = new FormData();
      formDataa.append('data',JSON.stringify(formData));
      formDataa.append('file',this.selectedFile)      
      console.log(formDataa,"---Form Dataaaaaaaaa")
    
      // this.api.saveAssessmentForm(obj).subscribe((res)=>{
        this.api.saveAssessmentForm(formDataa).subscribe((res)=>{

      console.log(res,"---response");
      this.submitted= false;
      if(res.message == 'success'){
        this.saveform = res;
      this.notify.showSuccess('Success',res.message);
      console.log(this.saveform,"Successfully saved");
      this.formGroup.reset();
      }
      else if(!res){
        this.notify.showError('Failed',res.message);
      }
  });
   
  }

 
  month:any;
  day:any;
  year:any;
  click(field: any) {
  console.log("data",field);
  this.formGroup.controls['wardName'].setValue(field.wardId);
  // this.formGroup.controls['wardId'].setValue(field.wardId);
  this.formGroup.controls['taxRebatePercent'].setValue(field.taxRebatePercent);
  this.formGroup.controls['tax'].setValue(field.tax);
  // this.formGroup.controls['taxRebateType'].setValue(field.taxRebateType);
  this.formGroup.controls['totalArea'].setValue(field.totalArea);
  // this.formGroup.controls['propertyId'].setValue(field.propertyId);
  this.formGroup.controls['ownerName'].setValue(field.ownerName);
  this.formGroup.controls['fatherName'].setValue(field.fatherName);
  this.formGroup.controls['address'].setValue(field.address);
  this.formGroup.controls['houseNumber'].setValue(field.houseNumber);
  this.formGroup.controls['ARV'].setValue(field.ARV);
  this.formGroup.controls['zoneName'].setValue(field.zoneId);
  this.formGroup.controls['roadLocationName'].setValue(field.roadLocationId);
  this.formGroup.controls['constructionTypeName'].setValue(field.constructionTypeId);
  this.formGroup.controls['propertyTypeName'].setValue(field.propertyTypeId);
  this.formGroup.controls['propertyUseAsName'].setValue(field.propertyUseAsId);
  this. wardDataByZoneId();
  this.formGroup.controls['mohallaName'].setValue(field.mohallaId);
  this.mohallasByWardAndZone();
  // this.formGroup.controls['mohallaName'].setValue(field.mohallaNameId);
  this.formGroup.controls['citizenId'].setValue(field.citizenId);
  this.formGroup.controls['taxRebateType'].setValue(field.taxRebateType);
  this.month = field.assessmentDate.slice(0,2);
  this.day=field.assessmentDate.slice(3,5);
  this.year=field.assessmentDate.slice(6,10);
  this.formGroup.controls['assessmentDate'].setValue(this.year+"-"+this.month+"-"+this.day);
 

}


  }

  // onSubmit(formData: any) {
//   console.log(formData,"form Data");
//     this.submitted = true;
//     this.api.saveAssessmentForm(formData).subscribe((res)=>{
//       console.log(res,"---response");
//       this.submitted= false;
//       if(res){
//         this.saveform = res;
//       this.notify.showSuccess('Success',res.message);
//       console.log(this.saveform,"saveform");
//       }
//       else if(!res){
//         this.notify.showError('Failed',res.message);
//       }
      
//   });
   
//   }
  