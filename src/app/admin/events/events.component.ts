import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ColDef } from 'ag-grid-community';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { SpinnerService } from 'src/app/spinner.service';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {

  submitted = false;
  formGroup: FormGroup;
  button: string = "Submit";
  editedCellData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  columnDefs: ColDef[];
  private gridApi: any;
  private gridColumnApi: any;
  rowData: any;

  constructor(private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private spinner:SpinnerService,
    private notifyService: NotificationService, ) { 
    this.formGroup = this.formBuilder.group({
      id: 0,
      title:       ['', [Validators.required]],
      description: ['', [Validators.required]],
      startDate:  ['', [Validators.required]],
      endDate:    ['', [Validators.required]],
      status:      ['ACTIVE'],
      event_link:  ['',[Validators.required]]
    });
    this.columnDefs = [
      { headerName: 'SL NO',   valueGetter:"node.rowIndex+1", field: 'id', sortable: true, filter: true, width:200 },
      { headerName: 'Title', field: 'title', sortable: true, filter: true,width:710 },
      { headerName: 'Start Date', field: 'sDate', sortable: true, filter: true,width:150 },
      { headerName: 'End Date ', field: 'eDate', sortable: true, filter: true,width:150 },
      { headerName: 'Status', field: 'status', sortable: true, filter: true,width:150 },
     
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            window.scroll(0,0);
            this.button = "Update";
            let data = field.data;
            let stdate=data.startDate.slice(0,10);
            let endate=data.endDate.slice(0,10);
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['title'].setValue(data.title);
            this.formGroup.controls['status'].setValue(data.status);
            this.formGroup.controls['event_link'].setValue(data.event_link);
            this.formGroup.controls['description'].setValue(data.description);
            this.formGroup.controls['startDate'].setValue(stdate);
            this.formGroup.controls['endDate'].setValue(endate);
          },
          label: "Edit"
        },
        minWidth: 150,
      },
    ];

    this.formGroup.get('startDate')?.valueChanges.subscribe((value) =>{
      this.formGroup.get('endDate')?.updateValueAndValidity();
    });
    this. getEventsList();
  }

  dlength:any = '5000';
  len:any;

  discriptionlength(){
    let discription = this.formGroup.controls['description'].value;
    this.len = this.dlength -  discription.length;
  }
  lengthReset(){
    this.len = null;
  }

 
  
  getEventsList() {
    this.spinner.show();
    this.aapi.getEvents().subscribe((res) => {
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.rowData = res.response;
          console.log(this.rowData, "check for date format");
          this.rowData.forEach((ele: any) => {
            if (ele.startDate) {
              ele.sDate = this.formatDate(ele.startDate); // Format and store start date
            }
            if (ele.endDate) {
              ele.eDate = this.formatDate(ele.endDate); // Format and store end date
            }
          });
          console.log(this.rowData, "eventsList");
        } else if (res.status == 'fail') {
          this.notifyService.showError('Failed', res.message);
        }
      }, 400);
    });
  }

  formatDate(date: string) {
    const formattedDate = new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
    return formattedDate;
  }


  onSubmit(formData:any){
    this.submitted = true;
    this.button = "Submit";
    if (this.formGroup.invalid) return;
    console.log(formData,"---------------------------");
    this.aapi.saveEvents(formData).subscribe((res) => {
      this.submitted = false;
      console.log(res);

      if (res.status) {
        this.getEventsList();
        this.formGroup.controls['id'].setValue(0);
        this.formGroup.controls['title'].setValue('');
        this.formGroup.controls['description'].setValue('');
        this.formGroup.controls['startDate'].setValue('');
        this.formGroup.controls['endDate'].setValue('');
        this.formGroup.controls['status'].setValue('ACTIVE');
        this.formGroup.controls['event_link'].setValue('');
        this.len = null;
        this.formGroup.reset();
        this.notifyService.showSuccess('Success', res.message);

      } else if (!res.status) {
        this.notifyService.showError('Failed', res.message);
      }
      
    });
  }
  

  ngOnInit(): void {
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this. getEventsList();
  }

  

}
