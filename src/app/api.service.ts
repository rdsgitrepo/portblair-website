import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { sha256, sha224 } from 'js-sha256';
import { environment } from '../environments/environment';

const pbmc_context = "https://pbmc.gov.in/portblair";
const pbmc_citizen_login = "/pbmc/auth/api/user/login";
const pbmc_uldId = 100;
const pbmc_salt = "69aaf2a9ab0bd670432875add0bafd9914643a0d01d68556dd3379b48d603b7556e73739c32ea1a6fecac61c9346037ed8a434fb22a80092ccbd4e6215c619f9";

const pbmc_citizen_propertytax_fetchdata = "/pbmc/auth/api/propertytax/fetchdata/@@uldId@@/@@propertyId@@";
const pbmc_citizen_propertytax_savepayment = "/pbmc/auth/api/propertytax/savepayment";
const pbmc_citizen_propertytax_fetchpaymenthistory = "/pbmc/auth/api/propertytax/fetchpaymenthistory/@@uldId@@/@@propertyId@@";

const pbmc_citizen_waterconservancy_fetchdata= "/pbmc/auth/api/waterconservancy/fetchdata/@@uldId@@/@@citizenId@@";
const pbmc_citizen_waterconservancy_fetchpaymenthistory = "/pbmc/auth/api/waterconservancy/fetchpaymenthistory/@@uldId@@/@@citizenId@@";
const pbmc_citizen_waterconservancy_savepayment="/pbmc/auth/api/waterconservancy/savepayment";

const pbmc_shoprent_fetchdata = "/pbmc/auth/api/shoprent/fetchdata/@@uldId@@/@@shopId@@";
const pbmc_shoprent_savepayment = "/pbmc/auth/api/shoprent/savepayment";
const pbmc_shoprent_fetchpaymenthistory = "/pbmc/auth/api/shoprent/fetchpaymenthistory/@@uldId@@/@@shopId@@";

const pbmc_commercialwater_fetchdata = "/pbmc/auth/api/commercialwater/fetchdata?ulbid=@@uldId@@&uniqueid=@@uniqueId@@";
const pbmc_commercialwater_savepayment = "/pbmc/auth/api/commercialwater/savepayment";
const pbmc_commercialwater_paymenthistory = "/pbmc/auth/api/commercialwater/fetchpaymenthistory?ulbid=@@uldId@@&uniqueid=@@uniqueId@@";
const pbmc_revenue_fetchmasterinfo  =  "/pbmc/auth/api/revenue/fetchmasterinfo/@@uldId@@";
const pbmc_revenue_paymenthistory_fetchdata="/pbmc/auth/api/revenue/fetchpaymenthistory/@@uldId@@/@@chargeId@@";
const pbmc_revenue_savepayment="/pbmc/auth/api/revenue/savepayment";
const pbmc_assessment_fetchLinkedProperties="/pbmc/auth/api/assessment/fetchlinkedproperties/@@uldId@@/@@assessmentId@@";
const pbmc_assessment_masters_zone = "/pbmc/auth/api/assessment/masters/zones/@@uldId@@";
const pbmc_assessment_wardsinfo="/pbmc/auth/api/assessment/masters/wards/@@uldId@@";
const pbmc_assessment_masters_mohallas="/pbmc/auth/api/assessment/masters/mohallas/@@uldId@@";
const pbmc_assessment_roadlocations="/pbmc/auth/api/assessment/masters/roadlocations/@@uldId@@";
const pbmc_assessment_masters_propertytypes="/pbmc/auth/api/assessment/masters/propertytypes/@@uldId@@";
const pbmc_assessment_masters_propertyuseas="/pbmc/auth/api/assessment/masters/propertyuseas/@@uldId@@";
const pbmc_assessment_constructiontypes="/pbmc/auth/api/assessment/masters/constructiontypes/@@uldId@@";
const pbmc_assessment_masters_rebatemaster="/pbmc/auth/api/assessment/masters/rebatemaster/@@uldId@@";
const pbmc_assessment_masters_floorlist="/pbmc/auth/api/assessment/masters/floorlist/@@uldId@@";
const pbmc_assessment_masters_saveform ="/pbmc/auth/api/assessment/saveform";

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  public server:string = "https://202.21.38.218:2999";
  public contextURL:string = '';
  facebook = "https://www.facebook.com/SmartPortBlair";//"https://WWW.facebook.com/profile.php?id=100088086421282&is_tour_completed=true";
  linkedin ="https://www.linkedin.com/in/port-blair-smart-city-246599257/";
  kooapp ="https://www.kooapp.com/profile/port_blair_smart_projects_limited";
  xtwitter = "https://x.com/SmartPortBlair";//"https://twitter.com/SmartPortBlair?t=srMkEwRWqhDPmor5DdP_Pg&s=80";
  instagram = "https://www.instagram.com/smartportblair";
  snapchat = "https://www.snapchat.com/add/pbspl01?share_id=Hb-kbrV-4fU&locale=en-GB";
  pintrest = "https://in.pinterest.com/SmartPortBlair/";

  headers:any={
    Authorization:pbmc_salt
  }
  
  constructor(private http:HttpClient) {
    this.contextURL = environment.pbmc_contextURL;
   }

  getHeaders(){
      let data = localStorage.getItem('user')
      if(data){
        let user = JSON.parse(data);
        this.headers['userId'] = user?.userId;
        this.headers['sessionToken'] = user.sessiontoken;
      }     

    return {headers:this.headers};
  }

 

  // getHeaders(){
  //   localStorage.setItem('user',JSON.stringify({
  //     "address": "-",
  //   "city": "100",
  //   "mobile": "8686486999",
  //   "fatherHusbandName": "-",
  //   "name": "Rama Krishna",
  //   "userId": "8007",
  //   "sessiontoken": "ZoNhSNnHFLnRqrTwlY1UE8IklPPUL1IKwtabXB9KVQTVBhqb8kIzCFpNHmFpj0vtsJhh15fCq2oOWQjavxIkhnWkmBodWUqE6fSrR5wLdXXo0qZvmpIUpI95rRaxqZOhwpT1vNiG3KJfj1noxqx4edzb3er0aoxzjKbova7RXCu8thdz79Cpsw3kUFqAWZAoVt7jfYNO92uX4MjKZUf61wAC8alZzRwt8AFj3OCWfxNpkLiRNVkoaZFCZP6KQQfN",
  //   "email": "-",
  //   "status": "success"
  // }))
  //   if(localStorage.getItem('user')){
  //     let user = JSON.parse(localStorage['user']);
  //     this.headers['userId'] = user?.userId;
  //     // this.headers['sessionToken'] = user.sessiontoken;
  //     this.headers['sessionToken'] = "ZoNhSNnHFLnRqrTwlY1UE8IklPPUL1IKwtabXB9KVQTVBhqb8kIzCFpNHmFpj0vtsJhh15fCq2oOWQjavxIkhnWkmBodWUqE6fSrR5wLdXXo0qZvmpIUpI95rRaxqZOhwpT1vNiG3KJfj1noxqx4edzb3er0aoxzjKbova7RXCu8thdz79Cpsw3kUFqAWZAoVt7jfYNO92uX4MjKZUf61wAC8alZzRwt8AFj3OCWfxNpkLiRNVkoaZFCZP6KQQfN04c3CJoVae6LG5mbL8bx5ha2YA3GIAK4DAG29lUsnSGuj1SbUDOHGamxceBXohNbXPRIXKJ7YxCSm2DpMqNq1lVGdTOydOpVD7f2dMJLjKux06qqylfaPVBo9Wnv2tLhgbftZwjUPcR5HMXARMZsdIgM5KzPQHGrlmBwIgZzO7cQqoE4sibYaEk5ITsUKridDyJNrU5MlfU1CSc8tkVODJdLthXD2EVl3lg2mCFBw57behXxbBWy4winIwqOGlbM";
  //   }
  //   return {headers:this.headers};
  // }

  
  authenticateCitizen(loginForm:any):Observable<any>{
    // debugger
    let sh1 = sha256(loginForm.password);
    let sh2 = sha256(sh1+pbmc_salt);
    loginForm.password = sh2;
    loginForm.salt = pbmc_salt;
    let formData: any = new FormData();
    formData.append('data', JSON.stringify(loginForm));
// debugger
    return this.http.post(
      this.contextURL+pbmc_citizen_login,
      formData,
      this.getHeaders()
    );
  }


  postRequest(url: string, object: any): Observable<any> {
    // object.salt = pbmc_salt;
    var formData: any = new FormData();
    formData.append('data', JSON.stringify(object));
    return this.http.post(
       this.contextURL+url,
       formData,
      this.getHeaders()
    );
  }

  getRequest(url: string): Observable<any> {
    console.log("get Request",this.headers);
    return this.http.get(
       this.contextURL+url,
      this.getHeaders()
    );    
  }

  getCitizenPropertyData(propertyId:any): Observable<any> {    
    let url = pbmc_citizen_propertytax_fetchdata.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@propertyId@@",propertyId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }

  getCitizenPropertytaxPaymentHistory(propertyId:any): Observable<any> {    
    let url = pbmc_citizen_propertytax_fetchpaymenthistory.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@propertyId@@",propertyId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }

  getCitizenWaterConservancyData(citizenId:any): Observable<any> {    
    let url = pbmc_citizen_waterconservancy_fetchdata.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@citizenId@@",citizenId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }
  
  savePaymentCitizenWaterConservancy(savepayment:any):Observable<any>{
    let url =  pbmc_citizen_waterconservancy_savepayment;
    console.log(url,"savepayment")
    return (this.postRequest(url,savepayment));
  }

  getCitizenWaterConservancyPaymentHistory(citizenId:any): Observable<any> {    
    let url = pbmc_citizen_waterconservancy_fetchpaymenthistory.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@citizenId@@",citizenId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }

  getCommercialWaterData(uniqueId:any): Observable<any> {    
    let url = pbmc_commercialwater_fetchdata.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@uniqueId@@",uniqueId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }
  getCommercialWaterPaymentHistory(uniqueId:any): Observable<any> {    
    let url = pbmc_commercialwater_paymenthistory.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@uniqueId@@",uniqueId); 
    console.log(pbmc_context+url)   
    return (this.getRequest(url));
  }
  getShopRentData(shopId:any): Observable<any> {
    let url = pbmc_shoprent_fetchdata.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@shopId@@",shopId);
    console.log(pbmc_context+url);
    return (this.getRequest(url));
  }
  getShopRentHistory(shopId:any): Observable<any> {
    let url = pbmc_shoprent_fetchpaymenthistory.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@shopId@@",shopId);
    console.log(pbmc_context+url);
    return (this.getRequest(url));
  }

  // ------------
  getMasterInfo(): Observable<any> {
    let url = pbmc_revenue_fetchmasterinfo.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getPaymentHistoryData(chargeId:any): Observable<any> {
    let url = pbmc_revenue_paymenthistory_fetchdata.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace('@@chargeId@@',chargeId);
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  saveRevenuePayment(savepayment:any):Observable<any>{
    let url =  pbmc_revenue_savepayment;
    console.log(url,"savepayment")
    return (this.postRequest(url,savepayment));
  }
  getLinkedProperties(assessmentId:any): Observable<any> {
    let url = pbmc_assessment_fetchLinkedProperties.replace("@@uldId@@",(pbmc_uldId).toString());
    url = url.replace("@@assessmentId@@",assessmentId);
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getMasterZone(): Observable<any> {
    let url = pbmc_assessment_masters_zone.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getWardInfo(): Observable<any> {
    let url = pbmc_assessment_wardsinfo.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getMasterMohallas(): Observable<any> {
    let url = pbmc_assessment_masters_mohallas.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getRoadLocationsInfo(): Observable<any> {
    let url = pbmc_assessment_roadlocations.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getMasterPropertytypes(): Observable<any> {
    let url = pbmc_assessment_masters_propertytypes.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getMasterPropertyuseas(): Observable<any> {
    let url = pbmc_assessment_masters_propertyuseas.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  getConstructionTypes(): Observable<any> {
    let url = pbmc_assessment_constructiontypes.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }

  getMasterRebatemaster(): Observable<any> {
    let url = pbmc_assessment_masters_rebatemaster.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }

  getMasterFloorlistmaster(): Observable<any> {
    let url = pbmc_assessment_masters_floorlist.replace("@@uldId@@",(pbmc_uldId).toString());
    console.log(pbmc_context+url)
    return (this.getRequest(url));
  }
  saveAssessmentForm(saveform:any):Observable<any>{
    let url =  pbmc_assessment_masters_saveform;
    console.log(url,"saveform")
    return (this.postRequest(url,saveform));
  }

  savePaymentPropertyTax(savepayment:any):Observable<any>{
    let url =  pbmc_citizen_propertytax_savepayment;
    console.log(url,"savepayment")
    return (this.postRequest(url,savepayment));
  }

  savePaymentCommercialWater(savepayment:any):Observable<any>{
    let url =  pbmc_commercialwater_savepayment;
    console.log(url,"savepayment")
    return (this.postRequest(url,savepayment));
  }

  savePaymentShopRent(savepayment:any):Observable<any>{
    let url =  pbmc_shoprent_savepayment;
    console.log(url,"savepayment")
    return (this.postRequest(url,savepayment));
  }
  
  // ulbId:any={
  //   Id:pbmc_uldId
  // }
  // getUldId():Observable<any>{
  //    return (pbmc_uldId);
  // }

  // uldId$:Subject<any> = new Subject<any>();
  // getUldId():Observable<any>{
  //   return this.uldId$.asObservable();
  // }
  // pbmcUldId:any;
  // uldId(){
  //   this.pbmcUldId = pbmc_uldId;
  //   this.uldId$.next(this.pbmcUldId);
  // }
ulbId:any;
getUldId(){
  this.ulbId = pbmc_uldId;
  console.log(this.ulbId,"---UlbId");
  return this.ulbId;

}


}
