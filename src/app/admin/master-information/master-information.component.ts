import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Console } from 'console';
import { ApiService } from 'src/app/api.service';
import { LoadingService } from 'src/app/loading.service';
import { NotificationService } from 'src/app/notification.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { SpinnerService } from 'src/app/spinner.service';
import { AdminApiService } from 'src/app/admin-api.service';
import { RazorPayService } from 'src/app/razor-pay.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-master-information',
  templateUrl: './master-information.component.html',
  styleUrls: ['./master-information.component.css']
})
export class MasterInformationComponent implements OnInit {

 
  address_value:any;
     amount_value:any;
    gst_value:any;
    head_value:any;
    cautionMoney_value:any;
    chargeId_value:any;
    location_value:any;
    manualReceiptNumber_value:any;
    stateId_value:any;
    name_value:any;
    mobile_value:any;
    tds_value:any;
    totalAmount_value:any;
    transfererAddress_value:any;
    transfererCitizenId_value:any;
    transfererMobile_value:any;
    transfererName_value:any;
    charge_name:any;
    ulbId__value:any;
    waterId_value:any;

    languageData:any;
  constructor(
    private api:ApiService,
    private aapi: AdminApiService,
    private razorPayService: RazorPayService,
    private router:Router,
    public loader:LoadingService,
    private notifyService: NotificationService,
    private languageDataService:GetLanguageDataService,
    private spinner:SpinnerService
  ) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.getMasterInformation();
   }

  ngOnInit(): void {

  }

  masterData:any = [];
  selectedMasterData:any = []
  selectedMaster:any;
  paymentsave:any=[];
  getMasterInformation(){
    this.loader.toggleLoading(true);
    this.api.getMasterInfo().subscribe((res)=>{
        if(res){
          this.masterData = res;
          console.log(this.masterData,"master data check");
          this.loader.toggleLoading(false);
        }
        else{
          this.loader.toggleLoading(false);
        }
    });
  }
  paymentHistory:any;

getPaymentHistory(cId:any)  {
    this.loader.toggleLoading(true);
    this.api.getPaymentHistoryData(cId).subscribe((res)=>{
        if(res){
          this.paymentHistory = res;
          console.log(this.paymentHistory,"master data check");
          this.loader.toggleLoading(false);
        }
        else{
          this.loader.toggleLoading(false);
        }
    });
  }
  linkedProperties:any;
  getSelectedMaster(){
    console.log(this.selectedMaster,"---charge id");
    this.selectedMasterData = this.masterData.filter((ele:any)=>{
      return ele.chargeId == this.selectedMaster
    })
    this.getPaymentHistory(this.selectedMaster);
  }

  submitValue: any = {};

  onSubmit(submitObject:any) {
    if(submitObject.gst_value!=undefined){
      submitObject.gst = submitObject.gst_value;
    }
    else{
      submitObject.gst = "0";
    }
    if(submitObject.address_value!=undefined){
      submitObject.address=submitObject.address_value;
    }
    else{
      submitObject.address="NA";
    }
    if(submitObject.mobile_value!=undefined){
      submitObject.mobile=submitObject.mobile_value;
    }
    else{
      submitObject.mobile="0000000000";
    }
    if(submitObject.amount_value!=undefined){
      submitObject.amount=submitObject.amount_value;
    }
    else{
      submitObject.amount="0";
    }
    if(submitObject.cautionMoney_value!=undefined){
      submitObject.cautionMoney=submitObject.cautionMoney_value;
    }
    else{
      submitObject.cautionMoney="0";
    }
    if(submitObject.dateFrom_value!=undefined){
      submitObject.dateFrom=submitObject.dateFrom_value;
    }
    else{
      submitObject.dateFrom="NA";
    }

    if(submitObject.dateTo_value!=undefined){
      submitObject.dateTo=submitObject.dateTo_value;
    }
    else{
      submitObject.dateTo="NA";
    }

    if(submitObject.head_value!=undefined){
      submitObject.head=submitObject.head_value;
    }
    else{
      submitObject.head="NA";
    }
    if(submitObject.location_value!=undefined){
      submitObject.location=submitObject.location_value;
    }
    else{
      submitObject.location="NA";
    }
    if(submitObject.manualReceiptNumber_value!=undefined){
      submitObject.manualReceiptNumber=submitObject.manualReceiptNumber_value;
    }
    else{
      submitObject.manualReceiptNumber="0";
    }
    if(submitObject.name_value!=undefined){
      submitObject.name=submitObject.name_value;
    }
    else{
      submitObject.name="NA";
    }
    if(submitObject.tds_value!=undefined){
      submitObject.tds = submitObject.tds_value;
    }
    else{
      submitObject.tds = "0";
    }
    if(submitObject.tenderName_value!=undefined){
      submitObject.tenderName=submitObject.tenderName_value;
    }
    else{
      submitObject.tenderName="NA";
    }
    if(submitObject.totalAmount_value!=undefined){
      submitObject.totalAmount=submitObject.totalAmount_value;
    }
    else{
      submitObject.totalAmount="0";
    }
    if(submitObject.transfererAddress_value!=undefined){
      submitObject.transfererAddress=submitObject.transfererAddress_value;
    }
    else{
      submitObject.transfererAddress="NA";
    }
    if(submitObject.transfererMobile_value!=undefined){
      submitObject.transfererMobile=submitObject.transfererMobile_value;
    }
    else{
      submitObject.transfererMobile="0";
    }
    if(submitObject.transfererName_value!=undefined){
      submitObject.transfererName=submitObject.transfererName_value;
    }
    else{
      submitObject.transfererName="NA";
    }
    if(submitObject.waterId_value!=undefined){
      submitObject.waterId=submitObject.waterId_value;
    }
    else{
      submitObject.waterId="NA";
    }
    if(submitObject.remarks_value!=undefined){
      submitObject.remarks=submitObject.remarks_value;
    }
    else{
      submitObject.remarks="NA";
    }
    if(submitObject.citizenId_value!=undefined){
      submitObject.citizenId=submitObject.citizenId_value;
    }
    else{
      submitObject.citizenId="NA";
    }
    if(submitObject.transfererCitizenId_value!=undefined){
      submitObject.transfererCitizenId=submitObject.transfererCitizenId_value;
    }
    else{
      submitObject.transfererCitizenId="NA";
    }    
    submitObject.ulbId=submitObject.ulbId;
    submitObject.stateId=submitObject.stateId;
    submitObject.chargeId=submitObject.chargeId;
    submitObject.chargeName=submitObject.chargeName;
    delete submitObject.address_value;
    delete submitObject.mobile_value;
    delete submitObject.citizenId_value;
    delete submitObject.gst_value;
    delete submitObject.cautionMoney_value;
    delete submitObject.amount_value;
    delete submitObject.dateFromTo_value;
    delete submitObject.dateFrom_value;
    delete submitObject.dateTo_value;
    delete submitObject.head_value;
    delete submitObject.location_value;
    delete submitObject.manualReceiptNumber_value;
    delete submitObject.name_value;
    delete submitObject.tds_value;
    delete submitObject.tenderName_value;
    delete submitObject.totalAmount_value;
    delete submitObject.transfererAddress_value;
    delete submitObject.transfererMobile_value;
    delete submitObject.waterId_value;
    delete submitObject.remarks_value;
    delete submitObject.transfererName_value;
    delete submitObject.transfererCitizenId_value;

    this.submitValue = submitObject;
    this.processPayment(submitObject);
    // this.api.saveRevenuePayment(submitObject).subscribe((res)=>{
    //   this.paymentsave = res;
    //   console.log(this.paymentsave,"paymentsave")
    //   if(res){
    //     this.paymentsave = res;
    //     this.notifyService.showSuccess('Success',res.message);
    //     console.log(this.paymentsave,"paymentsave");
    //   }
    //   else if(!res){
    //     this.notifyService.showError('Failed',res.message);
    //   }
    // });
    // console.log(submitObject,"submit data");
    // console.log(this.masterData);
  }
  
    paymentOrder: any = null;
    ulbId: string = "0";
    citizenId: string = "";
    stateId: string = "";
    chargeId: string = "";
    chargeName: string = "";
    processPayment(submitObject: any){
          this.ulbId = submitObject?.ulbId
          this.stateId = submitObject?.stateId;
          this.chargeId = submitObject?.chargeId;
          this.chargeName = submitObject?.chargeName;
          let user: any = JSON.parse(localStorage.getItem("user") || "{}");
          this.loader.toggleLoading(true);
          this.citizenId = submitObject.citizenId;
          let paymentOrder = {
            citizenId: submitObject.citizenId,
            stateId: submitObject.stateId,
            chargeId: submitObject.chargeId,
            chargeName: submitObject.chargeName,
            receiptId: submitObject?.billNumber,
            receipt: submitObject?.billNumber,
            amount:submitObject?.amount*100,
            financialYear: submitObject?.financialYear,
            type: "MASTER_INFO"
          }
          this.razorPayService.paymentOrder(paymentOrder).subscribe((res: any)=>{
            console.log(res);
            this.paymentOrder = res;
            this.loader.toggleLoading(false);
            this.paymentOrder.id =  this.paymentOrder.id;

            this.paymentOrder.orderId = res.razorpayOrderId;
            this.paymentOrder.amount = res.amount;
            this.paymentOrder.customerName = user?.name; //your customer's name
              // customerEmail: payment?.customerEmail, 
              this.paymentOrder.customerMobile = user?.mobile;
            // }
            //this.submitValue
            this.makePayment(this.paymentOrder);
          }, (err: any)=>{
            console.log(err);
            
            this.loader.toggleLoading(false);
          });
        }
      
        makePayment(payment: any){
          // this.loader.toggleLoading(true);
          this.razorPayService.makePayment(payment,(res: any)=>{
            console.log(res);
            // this.loader.toggleLoading(false);
            this.savePaymentResponse(payment,res);
          }, (err: any)=>{
      
            console.log(err);
          });
        }
      
        savePaymentResponse(paymentRequest: any, paymentResponse: any){
          paymentRequest.razorpay_payment_id = paymentResponse.razorpay_payment_id;
          paymentRequest.razorpayPaymentId = paymentResponse.razorpay_payment_id;
          paymentRequest.razorpay_order_id = paymentResponse.razorpay_order_id;
          paymentRequest.razorpayOrderId = paymentResponse.razorpay_order_id;
          paymentRequest.razorpay_signature = paymentResponse.razorpay_signature;
          paymentRequest.razorpaySignature = paymentResponse.razorpay_signature;
          
      
          this.loader.toggleLoading(true);
          this.aapi.paymentOrder(paymentRequest).subscribe((res: any)=>{
            console.log(res);
            this.loader.toggleLoading(false);

            
            // paymentRequest.receiptDate
      
            this.updatePaymentStatusToNIC(paymentRequest,this.submitValue);
      
          }, (err: any)=>{
            console.log(err);
            this.loader.toggleLoading(false);
          });
        }
      
        updatePaymentStatusToNIC(paymentRequest: any, subObj: any){

          subObj.totalAmountPaid = subObj.totalAmount+"";
          subObj.totalAmount = subObj.totalAmount+"";
          subObj.receiptId = paymentRequest.razorpayPaymentId.split("_")[1];
          subObj.receiptDate = "03-05-2025";
          subObj.paymentMode = "CA";
          subObj.orderId = paymentRequest.orderId;
          subObj.amount = (parseInt(paymentRequest.amount)/100)+"";
          // let data: any = {
          //   ulbId:this.ulbId+"", 
          //   billNumber:paymentRequest.receipt,
          //   receiptId: paymentRequest.razorpayPaymentId,
          //   receiptDate:"24-04-2025",
          //   amountPaid:"'"+paymentRequest.amount+"'",
          //   paymentMode:"CA",
          //   mobileNumber:paymentRequest.customerMobile,
          //   name:paymentRequest.customerName,
          //   financialYear: paymentRequest.financialYear 
          // }
      let reqObj = {...subObj};
      console.log(reqObj)
        this.api.saveRevenuePayment(reqObj).subscribe((res)=>{
          // this.paymentsave = res;
          console.log(res,"paymentsave")
            // this.paymentsave = res;
            // this.notifyService.showSuccess('Success',res.message);
            // console.log(this.paymentsave,"paymentsave");
            Swal.fire("Payment!",res.message);
          
        }, (err: any)=>{
          // this.notifyService.showError('Failed',err.message);
          Swal.fire("Payment!",err.message);
        });
    
        }

}
