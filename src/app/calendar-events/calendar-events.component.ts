import { Component, OnInit } from '@angular/core';
import { Calendar, DateSelectArg, EventClickArg, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { DateClickArg } from '@fullcalendar/interaction';
import { SpinnerService } from '../spinner.service';
@Component({
  selector: 'app-calendar-events',
  templateUrl: './calendar-events.component.html',
  styleUrls: ['./calendar-events.component.css']
})
export class CalendarEventsComponent implements OnInit {

  calendar!: Calendar;
  eventsModel: EventInput[] = [];
  constructor(private spinner:SpinnerService,) {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400);
  }

  ngOnInit(): void {
    this.calendar = new Calendar(document.getElementById('calendar')!, {
      plugins: [dayGridPlugin, interactionPlugin],
      initialView: 'dayGridMonth',
      editable: true,
      selectable: true,
      selectMirror: true,
      dayMaxEvents: true,
      weekends: true,
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      dateClick: this.handleDateClick.bind(this),
      eventClick: this.handleEventClick.bind(this),
      eventsSet: this.handleEvents.bind(this),
      events: []
    });

    this.calendar.render();
  }

  handleDateClick(arg: DateClickArg) {
    let title = prompt('Enter event title:');
    if (title) {
      let startTime = prompt('Enter event start time (HH:mm):');
      let endTime = prompt('Enter event end time (HH:mm):');
  
      if (startTime && endTime) {
        const startDate = new Date(arg.date);
        const endDate = new Date(arg.date);
  
        const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
        const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
        startDate.setHours(startHour, startMinute, 0);
        endDate.setHours(endHour, endMinute, 0);
  
        const event = {
          title: title,
          start: startDate.toISOString(),
          end: endDate.toISOString(),
          allDay: false
        };
  
        this.calendar.addEvent(event);
      }
    }
  }
  // handleDateClick(arg: DateClickArg) {
  //   let title = prompt('Enter event title:');
  //   if (title) {
  //     let startDate = new Date(arg.date);
  //     let endDate = new Date(arg.date);
  
  //     let startTime = prompt('Enter event start time (YYYY-MM-DD HH:mm):');
  //     let endTime = prompt('Enter event end time (YYYY-MM-DD HH:mm):');
  
  //     if (startTime && endTime) {
  //       const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //       const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
  //       startDate.setHours(startHour, startMinute, 0);
  //       endDate.setHours(endHour, endMinute, 0);
  
  //       const event = {
  //         title: title,
  //         start: startDate,
  //         end: endDate,
  //         allDay: false
  //       };
  
  //       this.calendar.addEvent(event);
  //     }
  //   }
  // }
  // handleDateClick(arg: DateClickArg) {
  //   let title = prompt('Enter event title:');
  //   if (title) {
  //     let startDate = new Date(arg.date);
  //     let endDate = new Date(arg.date);
  
  //     let startTime = prompt('Enter event start time (HH:mm):');
  //     let endTime = prompt('Enter event end time (HH:mm):');
  
  //     if (startTime && endTime) {
  //       const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //       const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
  //       startDate.setHours(startHour, startMinute, 0);
  //       endDate.setHours(endHour, endMinute, 0);
  
  //       const event = {
  //         title: title,
  //         start: startDate,
  //         end: endDate,
  //         allDay: false
  //       };
  
  //       this.calendar.addEvent(event);
  //     }
  //   }
  // }
  // handleDateClick(arg: DateClickArg) {
  //   let title = prompt('Enter event title:');
  //   if (title) {
  //     let startDateTime = prompt('Enter event start date and time (YYYY-MM-DD HH:mm):');
  //     let endDateTime = prompt('Enter event end date and time (YYYY-MM-DD HH:mm):');
  
  //     if (startDateTime && endDateTime) {
  //       const [startDate, startTime] = startDateTime.split(' ');
  //       const [endDate, endTime] = endDateTime.split(' ');
  
  //       const [startYear, startMonth, startDay] = startDate.split('-').map(numStr => parseInt(numStr, 10));
  //       const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //       const [endYear, endMonth, endDay] = endDate.split('-').map(numStr => parseInt(numStr, 10));
  //       const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
  //       const start = new Date(startYear, startMonth - 1, startDay, startHour, startMinute);
  //       const end = new Date(endYear, endMonth - 1, endDay, endHour, endMinute);
  
  //       const event = {
  //         title: title,
  //         start: start,
  //         end: end,
  //         allDay: false
  //       };
  
  //       this.calendar.addEvent(event);
  //     }
  //   }
  // }
  // handleDateClick(arg: DateClickArg) {
  //   let title = prompt('Enter event title:');
  //   if (title) {
  //     let startDate = new Date(arg.date);
  //     let endDate = new Date(arg.date);
  
  //     let startTime = prompt('Enter event start time (HH:mm):');
  //     let endTime = prompt('Enter event end time (HH:mm):');
  
  //     if (startTime && endTime) {
  //       const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //       const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
  //       startDate.setHours(startHour, startMinute, 0);
  //       endDate.setHours(endHour, endMinute, 0);
  
  //       if (endDate > startDate) {
  //         const event = {
  //           title: title,
  //           start: startDate.toISOString(),
  //           end: endDate.toISOString(),
  //           allDay: false
  //         };
  
  //         this.calendar.addEvent(event);
  //       } else {
  //         alert('End date should be greater than start date.');
  //       }
  //     }
  //   }
  // }
  

  // handleEventClick(arg: any) {
  //   if (confirm(`Are you sure you want to delete the event '${arg.event.title}'`)) {
  //     arg.event.remove();
  //   }
  // }

  // handleEventClick(arg: EventClickArg) {
  //   const event = arg.event;

  //   const options = ['Edit', 'Delete'];
  //   const action = prompt('Choose an action:\n1. Edit\n2. Delete');

  //   if (action === '1') {
  //     let title = prompt('Enter event title:', event.title);
  //     if (title !== null) {
  //       let startTime = prompt('Enter event start time (HH:mm):', event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  //       let endTime = prompt('Enter event end time (HH:mm):', event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  //       if (startTime !== null && endTime !== null) {
  //         const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //         const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));

  //         event.setProp('title', title);
  //         event.setStart(event.start.set({ hour: startHour, minute: startMinute }));
  //         event.setEnd(event.end.set({ hour: endHour, minute: endMinute }));

  //         this.calendar.render(); // Update the calendar to reflect the changes
  //       }
  //     }
  //   } else if (action === '2') {
  //     if (confirm(`Are you sure you want to delete the event '${event.title}'`)) {
  //       event.remove();
  //     }
  //   }
  // }
  // handleEventClick(arg: EventClickArg) {
  //   const event = arg.event;
  
  //   const options = ['Edit', 'Delete'];
  //   const action = prompt('Choose an action:\n1. Edit\n2. Delete');
  
  //   if (action === '1') {
  //     let title = prompt('Enter event title:', event.title);
  //     if (title !== null) {
  //       let startTime = prompt('Enter event start time (HH:mm):', event.start ? event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '');
  //       let endTime = prompt('Enter event end time (HH:mm):', event.end ? event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '');
  
  //       if (startTime !== null && endTime !== null) {
  //         const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
  //         const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
  //         event.setProp('title', title);
  //         if (event.start) {
  //           event.setStart(event.start.set({ hour: startHour, minute: startMinute }));
  //         }
  //         if (event.end) {
  //           event.setEnd(event.end.set({ hour: endHour, minute: endMinute }));
  //         }
  
  //         this.calendar.render(); 
  //       }
  //     }
  //   } else if (action === '2') {
  //     if (confirm(`Are you sure you want to delete the event '${event.title}'`)) {
  //       event.remove();
  //     }
  //   }
  // }

  handleEventClick(arg: EventClickArg) {
    const event = arg.event;
  
    const options = ['Edit', 'Delete'];
    const action = prompt('Choose an action:\n1. Edit\n2. Delete');
  
    if (action === '1') {
      let title = prompt('Enter event title:', event.title);
      if (title !== null) {
        let startTime = prompt('Enter event start time (HH:mm):', event.start ? event.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '');
        let endTime = prompt('Enter event end time (HH:mm):', event.end ? event.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '');
  
        if (startTime !== null && endTime !== null) {
          const [startHour, startMinute] = startTime.split(':').map(numStr => parseInt(numStr, 10));
          const [endHour, endMinute] = endTime.split(':').map(numStr => parseInt(numStr, 10));
  
          const updatedStart = event.start ? new Date(event.start) : new Date();
          const updatedEnd = event.end ? new Date(event.end) : new Date();
  
          updatedStart.setHours(startHour, startMinute, 0);
          updatedEnd.setHours(endHour, endMinute, 0);
  
          event.setProp('title', title);
          event.setDates(updatedStart, updatedEnd);
  
          this.calendar.render(); // Update the calendar to reflect the changes
        }
      }
    } else if (action === '2') {
      if (confirm(`Are you sure you want to delete the event '${event.title}'`)) {
        event.remove();
      }
    }
  }
  
  

  handleEvents() {
    this.eventsModel = this.calendar.getEvents().map(event => ({
      title: event.title,
      start: event.start,
      end: event.end,
      allDay: event.allDay
    })) as EventInput[];
  }
  

}
