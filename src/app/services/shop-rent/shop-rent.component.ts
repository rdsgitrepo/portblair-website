import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { LoadingService } from 'src/app/loading.service';
import { GetLanguageDataService } from 'src/app/get-language-data.service';
import { SpinnerService } from 'src/app/spinner.service';
import { AdminApiService } from 'src/app/admin-api.service';
import { RazorPayService } from 'src/app/razor-pay.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-shop-rent',
  templateUrl: './shop-rent.component.html',
  styleUrls: ['./shop-rent.component.css']
})
export class ShopRentComponent implements OnInit {

  shopId: any = '';
  shoprentData: any;
  shoprentHistory: any = [];
  languageData: any;

  // Validation properties
  showShopIdError: boolean = false;
  showHistoryError: boolean = false;
  noShopData: boolean = false;
  noPaymentHistory: boolean = false;
  showReceipt: boolean = false;
  receiptData: any = null;
  showPaymentForm: boolean = false;

  constructor(
    private api: ApiService,
    private aapi: AdminApiService,
    private razorPayService: RazorPayService,
    private router: Router,
    public loader: LoadingService,
    private languageDataService: GetLanguageDataService,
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

  ngOnInit(): void {
  }

  backToCurrentSelection() {
    this.resetCurrentTab();
  }

  backToHistorySelection() {
    this.resetHistoryTab();
  }

  resetCurrentTab() {
    this.shoprentData = null;
    this.showShopIdError = false;
    this.noShopData = false;
    this.showReceipt = false;
    this.showPaymentForm = false;
    this.receiptData = null;
  }

  resetHistoryTab() {
    this.shoprentHistory = [];
    this.showHistoryError = false;
    this.noPaymentHistory = false;
  }

  getShopData() {
    // Reset states
    this.showShopIdError = false;
    this.noShopData = false;
    this.showReceipt = false;
    
    if (this.shopId == "" || !this.shopId) {
      this.showShopIdError = true;
      return;
    }
    
    console.log(this.shopId, "--------ShopId");
    this.showPaymentForm = true;
    this.loader.toggleLoading(true);
    this.api.getShopRentData(this.shopId).subscribe((res: any) => {
      this.loader.toggleLoading(false);
      console.log(res, "--Shop Data");
      if (res.message == 'Unauthorized Request') {
        this.navigateToLoginPage();
      } else {
        if (res && res.shopId) {
          this.shoprentData = res;
          this.noShopData = false;
        } else {
          this.shoprentData = null;
          this.noShopData = true;
        }
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.shoprentData = null;
      this.noShopData = true;
    });
  }

  getShopHistory() {
    // Reset states
    this.showHistoryError = false;
    this.noPaymentHistory = false;
    
    if (this.shopId == "" || !this.shopId) {
      this.showHistoryError = true;
      return;
    }
    
    console.log(this.shopId, "----------Shop Id");
    this.loader.toggleLoading(true);
    this.api.getShopRentHistory(this.shopId).subscribe((res: any) => {
      console.log(res, "--ShopRent History");
      this.loader.toggleLoading(false);
      if (res.message == 'Unauthorized Request') {
        this.navigateToLoginPage();
      } else {
        if (res && res.length > 0) {
          this.shoprentHistory = res;
          this.noPaymentHistory = false;
        } else {
          this.shoprentHistory = [];
          this.noPaymentHistory = true;
        }
      }
    }, (error) => {
      this.loader.toggleLoading(false);
      this.shoprentHistory = [];
      this.noPaymentHistory = true;
    });
  }

  navigateToLoginPage() {
    this.router.navigateByUrl('login');
    let navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify("services/shop-rent")
      }
    };
    this.router.navigate(['login'], navigationExtras);
    console.log(navigationExtras, "------item")
  }

  paymentOrder: any = null;
  ulbId: string = "0";
  citizenId: string = "";

  processPayment(shoprentData: any) {
    this.ulbId = shoprentData?.ulbId
    this.shopId = shoprentData?.shopId;
    let user: any = JSON.parse(localStorage.getItem("user") || "{}");
    this.loader.toggleLoading(true);
    this.citizenId = shoprentData.citizenId;
    let paymentOrder = {
      citizenId: shoprentData.citizenId,
      ulbId: shoprentData?.ulbId,
      shopId: shoprentData?.shopId,
      receiptId: shoprentData?.billNumber,
      receipt: shoprentData?.billNumber,
      amount: shoprentData?.totalPayable * 100,
      shopOwnerName: shoprentData?.shopOwnerName,
      type: "SHOP_RENT"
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
      billNumber: paymentRequest.receipt,
      receiptId: paymentRequest.id + "",
      shopId: paymentRequest.shopId,
      receiptDate: "24-04-2025",
      amountPaid: paymentRequest.amount + "",
      paymentMode: "CA",
      mobileNumber: paymentRequest.customerMobile,
      ownerName: paymentRequest.shopOwnerName
    }

    this.loader.toggleLoading(true);
    this.api.savePaymentShopRent(data).subscribe((res: any) => {
      console.log(res);
      this.loader.toggleLoading(false);

      Swal.fire(
        'Payment!',
        res.message
      );

      // Hide payment form and show receipt
      this.shoprentData = null;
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
        <h3 style="text-align: center; color: #2c3e50; margin-bottom: 10px;">Shop Rent Receipt</h3>
        <hr style="border: none; border-top: 1px solid #ccc;">

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">ULB ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.ulbId}</td>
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
            <th style="border: 1px solid #ccc; padding: 10px; text-align: left; background-color: #e9ecef;">Shop ID</th>
            <td style="border: 1px solid #ccc; padding: 10px;">${data.shopId}</td>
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
        <title>Shop Rent Receipt - ${data.receiptId}</title>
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