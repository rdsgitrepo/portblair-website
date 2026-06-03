import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { LoadingService } from 'src/app/loading.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { SpinnerService } from 'src/app/spinner.service';
import { RazorPayService } from 'src/app/razor-pay.service';
import { AdminApiService } from 'src/app/admin-api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-commercial-water',
  templateUrl: './commercial-water.component.html',
  styleUrls: ['./commercial-water.component.css']
})
export class CommercialWaterComponent implements OnInit {
  languageData: any;
  
  // Validation properties
  showUniqueIdError: boolean = false;
  showHistoryError: boolean = false;
  noCommercialWaterData: boolean = false;
  noPaymentHistory: boolean = false;
  showReceipt: boolean = false;
  receiptData: any = null;
  showPaymentForm: boolean = false;

  constructor(
    private api: ApiService,
    private aapi: AdminApiService,
    private router: Router,
    public loader: LoadingService,
    private languageDataService: GetLanguageDataService,
    private spinner: SpinnerService,
    private razorPayService: RazorPayService
  ) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);
    this.languageDataService.getSelectedLanguageData().subscribe((res: any) => {
      this.languageData = res;
      console.log(res, "vvvvvvvvvvvvvvvvvv")
    });
    this.languageDataService.changeSelectedLanguageData();
  }

  uniqueId: any;
  commercialWaterData: any;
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
    this.commercialWaterData = null;
    this.showUniqueIdError = false;
    this.noCommercialWaterData = false;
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
    this.showUniqueIdError = false;
    this.noCommercialWaterData = false;
    this.showReceipt = false;
    
    if (this.uniqueId == "" || !this.uniqueId) {
      this.showUniqueIdError = true;
      return;
    }
    
    console.log(this.uniqueId, "---Unique Id");
    this.showPaymentForm = true;
    this.loader.toggleLoading(true);
    this.api.getCommercialWaterData(this.uniqueId).subscribe((res) => {
      console.log("---Commercial Water Data", res);
      this.loader.toggleLoading(false);
      if (res.message == 'Unauthorized Request') {
        this.navigateToLoginPage();
      } else {
        if (res && res.length > 0) {
          this.commercialWaterData = res;
          this.noCommercialWaterData = false;
        } else {
          this.commercialWaterData = null;
          this.noCommercialWaterData = true;
        }
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.commercialWaterData = null;
      this.noCommercialWaterData = true;
    });
  }

  getPropertytaxPaymentHistory() {
    // Reset states
    this.showHistoryError = false;
    this.noPaymentHistory = false;
    
    if (this.uniqueId == "" || !this.uniqueId) {
      this.showHistoryError = true;
      return;
    }
    
    console.log(this.uniqueId, "---Unique Id");
    this.loader.toggleLoading(true);
    this.api.getCommercialWaterPaymentHistory(this.uniqueId).subscribe((res) => {
      console.log("---Payment History", res);
      this.loader.toggleLoading(false);
      if (res.message == 'Unauthorized Request') {
        this.navigateToLoginPage();
      } else {
        if (res && res.length > 0) {
          this.paymentHistory = res;
          this.noPaymentHistory = false;
        } else {
          this.paymentHistory = [];
          this.noPaymentHistory = true;
        }
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.paymentHistory = [];
      this.noPaymentHistory = true;
    });
  }

  navigateToLoginPage() {
    this.router.navigateByUrl('login');
    let navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify("services/commercial-water")
      }
    };
    this.router.navigate(['login'], navigationExtras);
    console.log(navigationExtras, "------item")
  }

  paymentOrder: any = null;
  ulbId: string = "0";
  citizenId: string = "";

  processPayment(cwd: any) {
    this.ulbId = cwd?.ulbId
    this.uniqueId = cwd?.uniqueId;
    let user: any = JSON.parse(localStorage.getItem("user") || "{}");
    this.loader.toggleLoading(true);
    this.citizenId = cwd.citizenId;
    let paymentOrder = {
      citizenId: cwd.citizenId,
      uniqueId: cwd.uniqueId,
      receiptId: cwd?.billNumber,
      receipt: cwd?.billNumber,
      amount: cwd?.totalPayable * 100,
      financialYear: cwd?.financialYear,
      type: "COMMERCIAL_WATER"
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
      // SweetAlert for error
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
      uniqueId: this.uniqueId,
      billNumber: paymentRequest.receipt,
      receiptId: paymentRequest.id + "",
      receiptDate: "24-04-2025",
      amountPaid: paymentRequest.amount + "",
      paymentMode: "CA",
      mobileNumber: paymentRequest.customerMobile,
      name: paymentRequest.customerName,
      financialYear: paymentRequest.financialYear
    }

    this.loader.toggleLoading(true);
    this.api.savePaymentCommercialWater(data).subscribe((res: any) => {
      console.log(res);
      this.loader.toggleLoading(false);

      Swal.fire(
        'Payment!',
        res.message
      );

      // Hide payment form and show receipt
      this.commercialWaterData = null;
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
        <h3 style="text-align: center; color: #2c3e50; margin-bottom: 10px;">Commercial Water Receipt</h3>
        <hr style="border: none; border-top: 1px solid #ccc;">

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">ULB ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.ulbId}</td>
          </tr>
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Unique ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.uniqueId}</td>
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
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Customer Mobile No.</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.mobileNumber}</td>
          </tr>
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Customer Name</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.name}</td>
          </tr>
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Financial Year</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.financialYear}</td>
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
        <title>Commercial Water Receipt - ${data.receiptId}</title>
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