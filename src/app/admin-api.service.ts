import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminApiService {

  public contextURL: string = '';

  headers:any={
    Authorization:null
  }
  constructor(private http: HttpClient) {
    this.contextURL = environment.contextURL;
  }
  getHeaders(){
    if(localStorage['auth_token']){
      this.headers['Authorization']="Bearer "+localStorage['auth_token'];
    }else{
      delete this.headers['Authorization'];
    }
    return this.headers;
  }
  getRequest(url: string): Observable<any> {
    return this.http.get(
      this.contextURL+'/' + url,
      {
        headers: this.getHeaders(),
      }
    );
    //ERROR----session-expired
    //We have to implement session expire code here
  }
  postRequest(url: string, object: any): Observable<any> {
    return this.http.post(
      this.contextURL+'/' + url,
      object,
      {
        headers: this.getHeaders(),
      }
    );

    //ERROR----session-expired
    //We have to implement session expire code here
  }

  

  authenticate(loginForm: any): Observable<any> {
    return this.postRequest('api/v1/authenticate', loginForm);
  }

  uploadFile(data:any){
    return this.postRequest('api/v1/file-upload/save',data);
  }

  downloadFileByFilePath(location:any){
    // let fileObj:any = {
    //  filePath:filePath
    // }
    // return this.postRequest('api/v1/file-upload/download',fileObj);
    // let encodedFilePath = encodeURIComponent(location);
    if(location){
      let encodedFilePath = encodeURIComponent(location);
      return this.contextURL+'/'+'api/v1/file-upload/download?location='+encodedFilePath; //location.replace(/\\/g, '/');
    }else{
      return null;
    }
  }

  downloadFileByFileIdAndType(fileId: any, type: string){
    return this.contextURL+'/'+('api/v1/file-upload/'+fileId+'/type/'+type+'/download');
  }

  downloadFileByFileId(fileId:any){
    return this.contextURL+'/'+('api/v1/file-upload/'+fileId+'/download');
  }

  deleteFile(ImagefileId:any){
    return this.getRequest('api/v1/file-upload/'+ImagefileId+'/delete');
  }

  getUploadsByCategory(categoryId:any){
    return this.getRequest('api/v1/file-upload/category/'+categoryId+'/list');
  }

  getAllFiles(){
    return this.getRequest('api/v1/file-upload/all');
  }
  
  saveContactForm(formData:any){
    return this.postRequest('api/v1/contact-form/save',formData);
  }

  getContactForm(): Observable<any>{
    return this.getRequest('api/v1/contact-form/list');
  }
  getContactFormBetweenStartAndEndDates(startDate:any,endDate:any): Observable<any>{
    return this.getRequest('api/v1/contact-form/startDate/'+startDate+'/endDate/'+endDate+'/list');
  }
  getContactFormBetweenStartAndEndDatesAndUserId(startDate:any,endDate:any,userId:any): Observable<any>{
    return this.getRequest('api/v1/contact-form/startDate/'+startDate+'/endDate/'+endDate+'/userId/'+userId+'/list');
  }
  getContactListByUserId(userId:any){
    return this.getRequest('api/v1/contact-form/userId/'+userId+'/list');
  }


  saveFeedbackForm(formData:any){
    return this.postRequest('api/v1/feedback/save',formData);
  }
  getFeedbackForm(): Observable<any>{
    return this.getRequest('api/v1/feedback/list');
  }
  getFeedbackFormBetweenStartAndEndDates(startDate:any,endDate:any): Observable<any>{
    return this.getRequest('api/v1/feedback/startDate/'+startDate+'/endDate/'+endDate+'/list');
  }
  getFeedbackFormBetweenStartAndEndDatesAndUserId(startDate:any,endDate:any,userId:any): Observable<any>{
    return this.getRequest('api/v1/feedback/startDate/'+startDate+'/endDate/'+endDate+'/userId/'+userId+'/list');
  }
  getFeedbackListByUserId(userId:any){
    return this.getRequest('api/v1/feedback/userId/'+userId+'/list');
  }
  getGalleryCategory(): Observable<any>{
    return this.getRequest('api/v1/gallery-category/list');
  }

  SaveGalleryCategory(formData:any){
    return this.postRequest('api/v1/gallery-category/save',formData);
  }

  getTendersBetweenStartAndEndDates(startDate:any,endDate:any): Observable<any>{
    return this.getRequest('api/v1/tenders/startDate/'+startDate+'/endDate/'+endDate+'/list');
  }
  getTenders(): Observable<any>{
    return this.getRequest('api/v1/tenders/list');
  }
  saveTenders(formData:any){
    return this.postRequest('api/v1/tenders/save',formData);
  }
  getEvents(): Observable<any>{
    return this.getRequest('api/v1/events/list');
  }
  saveEvents(formData:any){
    return this.postRequest('api/v1/events/save',formData);
  }
  
  savedirectors(formData:any){
    return this.postRequest('api/v1/board-of-directors/save',formData);
  }
  getdirectors(): Observable<any>{
    return this.getRequest('api/v1/board-of-directors/list');
  }
  downloadDirectorPhoto(fileId:any){
    return this.contextURL+'/'+('api/v1/board-of-directors/'+fileId+'/download');
  }

  getBoardofDirectorsList(): Observable<any> {
    return this.getRequest('api/v1/board-of-directors/list');
  }

  getActiveBoardofDirectorsList(): Observable<any> {
    return this.getRequest('api/v1/board-of-directors/active/list');
  }

  saveIpAddress(visitorIpAddress:any){
    return this.postRequest('api/v1/visitorsCount/save',visitorIpAddress);
  }
  getVisitorsCount(){
    return this.getRequest('api/v1/visitorsCount/list');
  }

  savenewsupdate(formData:any){
    return this.postRequest('api/v1/news-update/save',formData);
  }
  getnewsupdate(){
    return this.getRequest('api/v1/news-update/list');
  }
  getCareerAndTraining(): Observable<any>{
    return this.getRequest('api/v1/career-and-training/list');
  }

  SaveCareerAndTraining(formData:any){
    return this.postRequest('api/v1/career-and-training/save',formData);
  }

  savetourist(formData:any){
    return this.postRequest('api/v1/tourist-places/save',formData);
  }
  gettourist(): Observable<any>{
    return this.getRequest('api/v1/tourist-places/list');
  }

  saveempanelment(formData:any){
    return this.postRequest('api/v1/empanelment/save',formData);
  }
  getempanelment(){
    return this.getRequest('api/v1/empanelment/list');
  }

  savetraining(formData:any){
    return this.postRequest('api/v1/training/save',formData);
  }
  gettraininglist(){
    return this.getRequest('api/v1/training/list');
  }

  saveinvestments(formData:any){
    return this.postRequest('api/v1/investments/save',formData);
  }
  getinvestmentslist(){
    return this.getRequest('api/v1/investments/list');
  }

  getPresentEventsList(date:any){
    return this.getRequest('api/v1/events/date/'+date+'/list');
  }

  getnotifications(): Observable<any>{
    return this.getRequest('api/v1/notifications/list');
  }
  getCustomerNotifications(): Observable<any>{
    return this.getRequest('api/v1/customer/notifications/list');
  }
  savenotifications(formData:any){
    return this.postRequest('api/v1/notifications/save',formData);
  }
  getGalleryList(): Observable<any>{
    return this.getRequest('api/v1/file-upload/all');
  }
  // ----------------- message from ceo ----------

  getCeoMessage(): Observable<any>{
    return this.getRequest('api/v1/ceo_message/list');
  }

  saveCeoMessage(formData:any){
    return this.postRequest('api/v1/ceo_message/save',formData);
  }

   getKeyPersonnel(): Observable<any>{
    return this.getRequest('api/v1/key_personnel/list');
  }

  saveKeyPersonnels(formData:any){
    return this.postRequest('api/v1/key_personnel/save',formData);
  }

  getLinksByLinkType(linkType: any ){
    return this.getRequest('api/v1/links/linkType/'+linkType+'/list');
  }

  paymentOrderRequest(payment: any): Observable<any> {
    return this.postRequest('api/v1/razor-pay/order', payment );
  }
  paymentOrder(paymentResponse: any): Observable<any> {
    return this.postRequest('api/v1/razor-pay/payment/response/save', paymentResponse );
  }


  getCustomerNewsupdateList(){
    return this.getRequest('api/v1/customer/news-update/list');
  }

  getCustomerInvestmentsList(){
    return this.getRequest('api/v1/customer/investments/list');
  }

  getCustomerTourist(): Observable<any>{
    return this.getRequest('api/v1/customer/tourist-places/list');
  }

  getCustomerCareerAndTrainingList(): Observable<any>{
    return this.getRequest('api/v1/customer/career-and-training/list');
  }

  getCustomerTrainingList(){
    return this.getRequest('api/v1/customer/training/list');
  }

  getCustomerTenders(): Observable<any>{
    return this.getRequest('api/v1/customer/tenders/list');
  }

  getCustomerEmpanelmentList(){
    return this.getRequest('api/v1/empanelment/list');
  }

  getCustomerPresentEventsList(date:any){
    return this.getRequest('api/v1/customer/events/date/'+date+'/list');
  }

sendContactFormEmail(emailData: any): Observable<any> {
  console.log("email"+emailData);
  return this.postRequest(`api/v1/contact-form/sendContactEmail`, emailData); // Add leading slash
}
saveContactFormReply(replyData: any): Observable<any> {
  return this.postRequest(`api/v1/contact-form/savecontactreply`, replyData);
}
saveFeedbackFormReply(replyData:any):Observable<any>{
  return this.postRequest('api/v1/feedback/Reply',replyData);

}
}
