import { Injectable } from '@angular/core';
import { AdminApiService } from './admin-api.service';
import { Observable } from 'rxjs';

declare var Razorpay: any;

@Injectable({
  providedIn: 'root'
})
export class RazorPayService {

  constructor(
    private aapi: AdminApiService
  ) { }

  paymentOrder(payment: any): Observable<any> {
    return this.aapi.paymentOrderRequest(payment);
  }

  makePayment(payment: any, fnSuccess: any, fnErr: any){
    var options = {
      //rzp_live_F4VkaUv1TgJANI-------------rzp_test_UTSMBKQO79SUHU
      "key": "rzp_live_F4VkaUv1TgJANI",//"rzp_test_UTSMBKQO79SUHU", // Enter the Key ID generated from the Dashboard
      "amount": payment?.amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      "currency": "INR",
      "name": "Portblair Smart City", //your business name
      "description": payment?.description,
      // "image": "https://example.com/your_logo",
      "order_id": payment?.orderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      "handler": function (response: any){
          console.log(response.razorpay_payment_id,response.razorpay_order_id,response.razorpay_signature);
          fnSuccess(response);
      },
      "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information, especially their phone number
          "name": payment?.customerName, //your customer's name
          "email": payment?.customerEmail, 
          "contact": payment?.customerMobile  //Provide the customer's phone number for better conversion rates 
      },
      "notes": {
          "address": "Razorpay Corporate Office"
      },
      "theme": {
          "color": "#3399cc"
      }
    };
    var rzp1 = new Razorpay(options).open();
    rzp1.on('payment.failed', function (response: any){
            alert(response.error.code);
            alert(response.error.description);
            alert(response.error.source);
            alert(response.error.step);
            alert(response.error.reason);
            alert(response.error.metadata.order_id);
            alert(response.error.metadata.payment_id);
            fnErr(response);
    });
  
  }
}
