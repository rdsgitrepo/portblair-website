import { Component, OnInit } from '@angular/core';
import { AdminApiService } from '../admin-api.service';
import { SpinnerService } from '../spinner.service';
import { NotificationService } from '../notification.service';
import { CalendarOptions } from 'fullcalendar';
import dayGridPlugin from '@fullcalendar/daygrid';

declare var $:any;

@Component({
  selector: 'app-show-events',
  templateUrl: './show-events.component.html',
  styleUrls: ['./show-events.component.css']
})
export class ShowEventsComponent implements OnInit {
  rowData: any;
  selectedTab: string = '';
  presentData:any
  recentData:any
  futureData:any
  data: any;
  eventList:any=[];
  presentList:any=[];
  futureList:any = [];
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    weekends: true,
    dateClick: this.handleDateClick.bind(this),
    events:[
      {title:'title1',date:'2023-06-01'}
    ]
  };
  eventViewData:any = {};
  constructor(
    private aapi: AdminApiService,
    private spinner:SpinnerService,
    private notifyService: NotificationService,) {
    this.sendCurrentDate();
     }


  ngOnInit(): void {
  }


  sendCurrentDate() {

    let date = new Date();
    let dt = date.toISOString().slice(0,10);
    let events:any = [];
    this.aapi.getCustomerPresentEventsList(dt).subscribe((res)=>{
      if(res.status){
        console.log(res.response,"current list")
        this.presentList = res.response.presentevents;
        this.presentList.forEach((item:any)=>{
          console.log(item)
          item.start = new Date(item.startDate);
          item.end = new Date(item.endDate);
          events.push(item);
        });
        
        this.futureList = res.response.futureEvents;
        this.futureList.forEach((item:any)=>{
          console.log(item);
          item.start = new Date(item.startDate);
          item.end = new Date(item.endDate);
          events.push(item);
        });
        this.calendarOptions.events = events;
        this.calendarOptions.dateClick = function(args:any){
          alert('date click! ' + args.dateStr);
        }
        console.log(this.presentList,"-----jnxjn")
      }
    })
  }
title = "";
  handleDateClick(arg:any) {
    console.log(arg);
    let ev = arg.event._def.extendedProps;
    this.title = arg.event.title;
    this.eventViewData = ev;
    // alert('date click! ' + arg.dateStr);
    $("#eventViewModal").modal("show");
  }

  closeModal(){
    $("#eventViewModal").modal("hide");
  }

}
