import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { LoadingService } from 'src/app/loading.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { SpinnerService } from 'src/app/spinner.service';
import { RazorPayService } from 'src/app/razor-pay.service';
import { AdminApiService } from 'src/app/admin-api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-property-tax',
  templateUrl: './property-tax.component.html',
  styleUrls: ['./property-tax.component.css']
})
export class PropertyTaxComponent implements OnInit {
  languageData:any;
  constructor(
    private api:ApiService,
    private razorPayService: RazorPayService,
    private aapi: AdminApiService,
    private router:Router,
    public loader:LoadingService,
    private languageDataService:GetLanguageDataService,private spinner:SpinnerService,
  
  ) { 
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
  }
  propertyId:any;
  propertyData:any;
  paymentHistory:any = [];
  receiptData: any = null;
  showReceipt: boolean = false;
  showPaymentForm: boolean = false;
  showPropertyError: boolean = false;
  showHistoryError: boolean = false;
  noPaymentHistory: boolean = false;
  noPropertyData:boolean=false;
  ngOnInit(): void {
  }

  backToCurrentSelection(){
       this.resetCurrentTab();
  }

  backToHistorySelection(){
       this.resetHistoryTab();
  }
  resetCurrentTab() {
    this.showPropertyError = false;
    this.showPaymentForm = false;
    this.showReceipt = false;
    this.propertyData = null;
    this.noPropertyData = false; // Reset this too
  }
    resetHistoryTab() {
    this.showHistoryError = false;
    this.noPaymentHistory = false;
    this.paymentHistory = [];
  }
  getPropertyData() {
    // Reset states
    this.showPropertyError = false;
    this.noPropertyData = false;
    this.showReceipt = false;
    
    if (!this.propertyId || this.propertyId.trim() === "") {
      this.showPropertyError = true;
      return;
    }

    console.log(this.propertyId, "---Property Id");
    this.showReceipt = false;
    this.showPaymentForm = true;
    this.loader.toggleLoading(true);
    
    this.api.getCitizenPropertyData(this.propertyId).subscribe((res) => {
      console.log("---Property Data", res);
      this.loader.toggleLoading(false);
      if (res && res.propertyId) {
        this.propertyData = res;
        this.noPropertyData = false;
      } else {
        this.propertyData = null;
        this.noPropertyData = true; // Set to true only when API returns no data
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.propertyData = null;
      this.noPropertyData = true; // Also show message on error
    });
  }


  getPropertytaxPaymentHistory() {
    // Reset states
    this.showHistoryError = false;
    this.noPaymentHistory = false;
    
    if (!this.propertyId || this.propertyId.trim() === "") {
      this.showHistoryError = true;
      return;
    }
    
    console.log(this.propertyId, "---Property Id");
    this.loader.toggleLoading(true);
    this.api.getCitizenPropertytaxPaymentHistory(this.propertyId).subscribe((res) => {
      console.log("---Payment History", res);
      this.loader.toggleLoading(false);
      if (res && res.length > 0) {
        this.paymentHistory = res;
        this.noPaymentHistory = false;
      } else {
        this.paymentHistory = [];
        this.noPaymentHistory = true;
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.paymentHistory = [];
      this.noPaymentHistory = true;
    });
  }


  
    paymentOrder: any = null;
    ulbId: string = "0";
    citizenId: string = "";
    processPayment(propertyData: any, ev: any){
      this.ulbId = propertyData?.ulbId
      let user: any = JSON.parse(localStorage.getItem("user") || "{}");
      this.loader.toggleLoading(true);
      this.citizenId = propertyData.citizenId;
      let paymentOrder = {
        citizenId: propertyData.citizenId,
        propertyId: this.propertyId,
        receiptId: propertyData?.billNumber,
        receipt: propertyData?.billNumber,
        amount:propertyData?.totalPayable*100,
        type: "PROPERTY_TAX"
      }
      this.razorPayService.paymentOrder(paymentOrder).subscribe((res: any)=>{
        console.log(res);
        this.paymentOrder = res;
        this.loader.toggleLoading(false);
        this.paymentOrder.orderId = res.razorpayOrderId;
        this.paymentOrder.amount = res.amount;
        this.paymentOrder.customerName = user?.name; //your customer's name
          // customerEmail: payment?.customerEmail, 
          this.paymentOrder.customerMobile = user?.mobile;
        // }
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
        // Swal.fire(
        //           'Payment!',
        //           'Successfully payed!',
        //           'success'
        //         );
  
        this.updatePaymentStatusToNIC(paymentRequest);
  
  
  
      }, (err: any)=>{
        console.log(err);
        this.loader.toggleLoading(false);
      });
    }
  
    updatePaymentStatusToNIC(paymentRequest: any){

      let data: any = {
        ulbId:this.ulbId+"", 
        propertyId:this.propertyId,
        billNumber:paymentRequest.receipt,
        receiptId: paymentRequest.id+"",
        receiptDate:"24-04-2025",
        amountPaid:paymentRequest.amount+"",
        paymentMode:"CA",
        mobileNumber:paymentRequest.customerMobile,
        ownerName:paymentRequest.customerName
      }
  
      this.loader.toggleLoading(true);
      this.api.savePaymentPropertyTax(data).subscribe((res: any)=>{
        console.log(res);
        this.loader.toggleLoading(false);
        let fails = res.message.split("failure.");
        // if (fails && fails.length > 0){
        //   Swal.fire(
        //     'Failed!',
        //     fails[1],
        //     'error'
        //   );
        // }else{
        //   Swal.fire(
        //     'Payment!',
        //     res.message
        //   );
        // }
        Swal.fire(
          'Payment!',
          res.message
        );
        // if(res.message==='success'){

        // }
      this.propertyData = null;       // hide payment table
      this.receiptData = data;        // store receipt data
      this.showReceipt = true;
      this.showPaymentForm = false;



      }, (err: any)=>{
        console.log(err);
        this.loader.toggleLoading(false);
      });
    }
print(data: any): void {
  // Generate the HTML for the receipt
  const htmlContent = `
  <div style="font-family: Arial, sans-serif; margin: 40px; background-color: #f8f9fa;">
    <div style="background: #fff; border: 1px solid #ddd; padding: 30px; max-width: 700px; margin: auto; box-shadow: 0 0 8px rgba(0,0,0,0.1);">
      <h2 style="text-align: center; color: #2c3e50; margin-top: 0;">Port Blair Smart City</h2>
      <h3 style="text-align: center; color: #2c3e50; margin-bottom: 10px;">Property Tax Payment Receipt</h3>
      <hr style="border: none; border-top: 1px solid #ccc;">

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">ULB ID</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.ulbId}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Property ID</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.propertyId}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Bill Number</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.billNumber}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Receipt ID</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.receiptId}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Receipt Date</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.receiptDate}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Amount Paid</th>
          <td style="border: 1px solid #ccc; padding: 10px;">₹ ${(data.amountPaid / 100).toFixed(2)}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Payment Mode</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.paymentMode}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Mobile No.</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.mobileNumber}</td>
        </tr>
        <tr>
          <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Owner Name</th>
          <td style="border: 1px solid #ccc; padding: 10px;">${data.ownerName}</td>
        </tr>
      </table>

      <div style="margin-top: 30px; text-align: center; font-size: 0.9em; color: #555;">
        <p style="margin: 5px 0; color: green; font-weight: bold;">Payment Successful ✅</p>
        <p style="margin: 5px 0;">This is a computer-generated receipt and does not require a signature.</p>
        <p style="margin: 5px 0;">For more details, visit 
          <a href="https://portblairsmartcity.com/" target="_blank" style="color: #007bff; text-decoration: none;">www.portblairsmartcity.com</a>
        </p>
      </div>
    </div>
  </div>`;

  // Create a new print window
  const printWindow = window.open('', '_blank', 'width=800,height=900');
  if (!printWindow) return;

  // Complete HTML document with head, title, and print styles
  const htmlDocument = `
  <html>
    <head>
      <title>Property Tax Receipt - ${data.receiptId}</title>
      <style>
        @page { size: portrait; margin: 10mm; }
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 10px;
          background: #fff;
        }
        a { color: #007bff; text-decoration: none; }
        @media print {
          a { color: black; text-decoration: none; }
        }
      </style>
    </head>
    <body>${htmlContent}</body>
  </html>`;

  // Write and print
  printWindow.document.write(htmlDocument);
  printWindow.document.close();
  printWindow.focus();

  // Wait for the document to load before printing
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 500);
}




}
