import { Component, OnInit } from '@angular/core';
import { AbstractControl,FormBuilder,FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { ColDef } from 'ag-grid-community';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-feedback-form-report',
  templateUrl: './feedback-form-report.component.html',
  styleUrls: ['./feedback-form-report.component.css']
})
export class FeedbackFormReportComponent implements OnInit {

  feedbackList:any;
  userDetails:any;
  user:any;

  // Separate column definitions for active and replied tables
  activeColumnDefs: ColDef[];
  repliedColumnDefs: ColDef[];
  
  private activeGridApi: any;
  private activeGridColumnApi: any;
  private repliedGridApi: any;
  private repliedGridColumnApi: any;
  
  // Separate row data for active and replied feedbacks
  activeRowData: any = [];
  repliedRowData: any = [];
  
  editedCellData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  submitted:boolean=false;
  formGroup:FormGroup;
  
  // Reply functionality properties
  selectedFeedback: any = null;
  isReplySectionVisible: boolean = false;
  replySubmitted: boolean = false;
  replyMessage: string = '';
  
  constructor(private formBuilder:FormBuilder,
    private aapi: AdminApiService,private spinner:SpinnerService,
    private notifyService: NotificationService) {
      
      this.spinner.show();
      setTimeout(() => {
        this.spinner.hide();
      },400);
      
      this.formGroup = this.formBuilder.group({
        id:0, 
        startDate:['',[Validators.required]],
        endDate:['',[Validators.required]],           
      });
      
      // Column definitions for ACTIVE feedbacks (with reply button)
      this.activeColumnDefs = [
        {
          headerName: 'S.No', valueGetter:"node.rowIndex+1",
          sortable: true,
          filter: true,
          width:150,
        },
        { headerName: 'Name', field: 'name', sortable: true, filter: true,width:400 },
        { headerName: 'Email', field: 'email', sortable: true, filter: true,width:250},
        { headerName: 'Message', field: 'message', sortable: true, filter: true, width:200 },
        {
          headerName: 'Status',
          field: 'status',
          sortable: true,
          filter: true,
          editable: true,
          width:100
        },
        {
          headerName: 'Actions',
          field: 'actions',
          cellRenderer: 'btnCellRenderer',
          cellRendererParams: {
            clicked: this.onReplyClick.bind(this),
            label:'Reply'
          },
          width: 120
        }
      ];
      
      // Column definitions for REPLIED feedbacks (without reply button)
      this.repliedColumnDefs = [
        {
          headerName: 'S.No', valueGetter:"node.rowIndex+1",
          sortable: true,
          filter: true,
          width:150,
        },
        { headerName: 'Name', field: 'name', sortable: true, filter: true,width:400 },
        { headerName: 'Email', field: 'email', sortable: true, filter: true,width:250},
        { headerName: 'Message', field: 'message', sortable: true, filter: true, width:200 },
        {
          headerName: 'Status',
          field: 'status',
          sortable: true,
          filter: true,
          editable: true,
          width:100
        }
      ];
      
      this.formGroup.get('startDate')?.valueChanges.subscribe((value) => {
        this.formGroup.get('endDate')?.updateValueAndValidity();
      });
    }

  ngOnInit(): void {
  }

  onActiveGridReady(params: any) {
    this.activeGridApi = params.api;
    this.activeGridColumnApi = params.gridColumnApi;
  }
  
  onRepliedGridReady(params: any) {
    this.repliedGridApi = params.api;
    this.repliedGridColumnApi = params.gridColumnApi;
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  // Reply functionality methods
  onReplyClick(feedbackData: any) {
    this.selectedFeedback = feedbackData;
    this.isReplySectionVisible = true;
    this.replySubmitted = false;
    this.replyMessage = '';
  }

  sendReplyEmail() {
    this.replySubmitted = true;

    if (!this.replyMessage || this.replyMessage.trim().length < 2) {
      this.notifyService.showError("Error", "Please enter a reply message (minimum 2 characters)");
      return;
    }

    if (!this.selectedFeedback) {
      this.notifyService.showError("Error", "No feedback selected");
      return;
    }

    this.spinner.show();
    
    const emailData = {
      to: this.selectedFeedback.email,
      subject: 'Re: Your Feedback - Port Blair Project',
      message: this.replyMessage,
      feedbackId: this.selectedFeedback.id,
      replyContent: this.replyMessage,
      feedbackData: {
        name: this.selectedFeedback.name,
        email: this.selectedFeedback.email,
        message: this.selectedFeedback.message,
        status: this.selectedFeedback.status,
        id: this.selectedFeedback.id
      }
    };
    
    console.log('Sending email data:', emailData);

    this.aapi.saveFeedbackFormReply(emailData).subscribe((res) => {
      this.spinner.hide();
      if (res.status) {
        this.notifyService.showSuccess("Success", "Email sent successfully to " + this.selectedFeedback.email);
        this.resetReplySection();
        // Refresh the data to show updated status
        this.getFeedbackFormList();
      } else {
        this.notifyService.showError("Failed", "Failed to send email: " + res.message);
      }
    }, error => {
      this.spinner.hide();
      console.error('Email send error:', error);
      this.notifyService.showError("Error", "Failed to send email: " + error.message);
    });
  }

  resetReplySection() {
    this.isReplySectionVisible = false;
    this.selectedFeedback = null;
    this.replySubmitted = false;
    this.replyMessage = '';
  }

  getFeedbackFormList(){
    this.submitted = true;
    let sdate = this.formGroup.controls['startDate'].value;
    let edate = this.formGroup.controls['endDate'].value;

    if (this.formGroup.invalid) {
      return;
    }
    this.spinner.show();

    this.aapi.getFeedbackFormBetweenStartAndEndDates(sdate,edate).subscribe((res)=>{
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.submitted = false;
          this.feedbackList = res.response;
          
          // Separate data based on status
          this.activeRowData = res.response.filter((feedback: any) => 
            feedback.status === 'ACTIVE' || !feedback.status || feedback.status === ''
          );
          
          this.repliedRowData = res.response.filter((feedback: any) => 
            feedback.status === 'REPLIED'
          );
          
          console.log('Active feedbacks:', this.activeRowData);
          console.log('Replied feedbacks:', this.repliedRowData);
         
          this.notifyService.showSuccess("Success",res.message);          
        }else if (res.status == 'fail'){
          this.notifyService.showError('Failed', res.message);
        }
      },400);
    })
  }
}