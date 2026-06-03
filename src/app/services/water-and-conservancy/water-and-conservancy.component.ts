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
  selector: 'app-water-and-conservancy',
  templateUrl: './water-and-conservancy.component.html',
  styleUrls: ['./water-and-conservancy.component.css']
})
export class WaterAndConservancyComponent implements OnInit {
  citizenId: any = '';
  languageData: any;
  
  // Add validation properties
  showCitizenError: boolean = false;
  showHistoryError: boolean = false;
  noWaterData: boolean = false;
  noPaymentHistory: boolean = false;
  showReceipt: boolean = false;
  receiptData: any = null;
  showPaymentForm: boolean = false;

  constructor(
    private api: ApiService,
    private aapi: AdminApiService,
    private razorPayService: RazorPayService,
    private router: Router,
    private languageDataService: GetLanguageDataService,
    public loader: LoadingService, 
    private spinner: SpinnerService,
  ) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);
    this.languageDataService.getSelectedLanguageData().subscribe((res: any) => {
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
  }

  waterConservancyData: any;
  paymentHistory: any = [];

  ngOnInit(): void {
  }

  backToCurrentSelection() {
    this.resetCurrentTab();
  }

  backToHistorySelection() {
    this.resetHistoryTab();
  }

  resetCurrentTab() {
    this.waterConservancyData = null;
    this.showCitizenError = false;
    this.noWaterData = false;
    this.showReceipt = false;
    this.showPaymentForm = false;
    this.receiptData = null;
  }

  resetHistoryTab() {
    this.paymentHistory = [];
    this.showHistoryError = false;
    this.noPaymentHistory = false;
  }

  getPropertyData() {
    // Reset states
    this.showCitizenError = false;
    this.noWaterData = false;
    this.showReceipt = false;
    
    if (this.citizenId == "" || !this.citizenId) {
      this.showCitizenError = true;
      return;
    }
    
    console.log(this.citizenId, "---Citizen Id");
    this.showPaymentForm = true;
    this.loader.toggleLoading(true);
    this.api.getCitizenWaterConservancyData(this.citizenId).subscribe((res) => {
      this.loader.toggleLoading(false);
      console.log("---Water Conservancy Data", res);
      if (res && res.citizenId) {
        this.waterConservancyData = res;
        this.noWaterData = false;
      } else {
        this.waterConservancyData = null;
        this.noWaterData = true;
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.waterConservancyData = null;
      this.noWaterData = true;
    });
  }

  getPropertytaxPaymentHistory() {
    // Reset states
    this.showHistoryError = false;
    this.noPaymentHistory = false;
    
    if (this.citizenId == "" || !this.citizenId) {
      this.showHistoryError = true;
      return;
    }
    
    this.loader.toggleLoading(true);
    console.log(this.citizenId, "---Citizen Id");
    this.api.getCitizenWaterConservancyPaymentHistory(this.citizenId).subscribe((res) => {
      this.loader.toggleLoading(false);
      console.log("---Payment History", res);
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
  
 processPayment(waterConservancyData: any, ev: any) {
    this.ulbId = this.api.getUldId();
    let user: any = JSON.parse(localStorage.getItem("user") || "{}");
    this.loader.toggleLoading(true);
    let paymentOrder = {
      citizenId: this.citizenId,
      receiptId: waterConservancyData?.billNumber,
      receipt: waterConservancyData?.billNumber,
      amount: waterConservancyData?.totalPayable,
      type: "WATER_AND_CONSERVANCY"
    }
    this.razorPayService.paymentOrder(paymentOrder).subscribe((res: any) => {
      console.log(res);
      this.paymentOrder = res;
      this.loader.toggleLoading(false);
      this.paymentOrder.orderId = res.razorpayOrderId;
      this.paymentOrder.amount = res.amount;
      this.paymentOrder.customerName = user?.name;
      this.paymentOrder.customerMobile = user?.mobile;
      this.makePayment(this.paymentOrder);
    }, (err: any) => {
      console.log(err);
      this.loader.toggleLoading(false);
      // Replace alert with SweetAlert
      Swal.fire({
        icon: 'error',
        title: 'Payment Failed',
        text: err.error?.message || 'An error occurred during payment processing',
        confirmButtonText: 'OK'
      });
    });
  }

  makePayment(payment: any) {
    this.razorPayService.makePayment(payment, (res: any) => {
      console.log(res);
      this.savePaymentResponse(payment, res);
    }, (err: any) => {
      console.log(err);
    });
  }

  savePaymentResponse(paymentRequest: any, paymentResponse: any) {
    paymentRequest.razorpay_payment_id = paymentResponse.razorpay_payment_id;
    paymentRequest.razorpayPaymentId = paymentResponse.razorpay_payment_id;
    paymentRequest.razorpay_order_id = paymentResponse.razorpay_order_id;
    paymentRequest.razorpayOrderId = paymentResponse.razorpay_order_id;
    paymentRequest.razorpay_signature = paymentResponse.razorpay_signature;
    paymentRequest.razorpaySignature = paymentResponse.razorpay_signature;

    this.loader.toggleLoading(true);
    this.aapi.paymentOrder(paymentRequest).subscribe((res: any) => {
      console.log(res);
      this.loader.toggleLoading(false);
      this.updatePaymentStatusToNIC(paymentRequest);
    }, (err: any) => {
      console.log(err);
      this.loader.toggleLoading(false);
    });
  }

  updatePaymentStatusToNIC(paymentRequest: any) {
    let data: any = {
      ulbId: this.ulbId + "",
      citizenId: this.citizenId,
      billNumber: paymentRequest.receipt,
      receiptId: paymentRequest.id + "",
      receiptDate: "24-04-2025",
      amountPaid: paymentRequest.amount + "",
      paymentMode: "CA",
      mobileNumber: paymentRequest.customerMobile,
      ownerName: paymentRequest.customerName
    }

    this.loader.toggleLoading(true);
    this.api.savePaymentCitizenWaterConservancy(data).subscribe((res: any) => {
      console.log(res);
      this.loader.toggleLoading(false);
      
      Swal.fire(
        'Payment!',
        res.message
      );
      
      // Hide payment form and show receipt
      this.waterConservancyData = null;
      this.receiptData = data;
      this.showReceipt = true;
      this.showPaymentForm = false;

    }, (err: any) => {
      console.log(err);
      this.loader.toggleLoading(false);
    });
  }

  print(data: any): void {
    const htmlContent = `
    <div style="font-family: Arial, sans-serif; margin: 40px; background-color: #f8f9fa;">
      <div style="background: #fff; border: 1px solid #ddd; padding: 30px; max-width: 700px; margin: auto; box-shadow: 0 0 8px rgba(0,0,0,0.1);">
        <h2 style="text-align: center; color: #2c3e50; margin-top: 0;">Port Blair Smart City</h2>
        <h3 style="text-align: center; color: #2c3e50; margin-bottom: 10px;">Water And Conservancy Receipt</h3>
        <hr style="border: none; border-top: 1px solid #ccc;">

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">ULB ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.ulbId}</td>
          </tr>
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Citizen ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.citizenId}</td>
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

    const printWindow = window.open('', '_blank', 'width=800,height=900');
    if (!printWindow) return;

    const htmlDocument = `
    <html>
      <head>
        <title>Water & Conservancy Receipt - ${data.receiptId}</title>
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

    printWindow.document.write(htmlDocument);
    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  }
}
