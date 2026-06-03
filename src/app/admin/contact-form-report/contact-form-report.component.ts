import { Component, OnInit } from '@angular/core';
import { AbstractControl,FormBuilder,FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminApiService } from 'src/app/admin-api.service';
import { NotificationService } from 'src/app/notification.service';
import { ColDef } from 'ag-grid-community';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { SpinnerService } from 'src/app/spinner.service';

@Component({
  selector: 'app-contact-form-report',
  templateUrl: './contact-form-report.component.html',
  styleUrls: ['./contact-form-report.component.css']
})
export class ContactFormReportComponent implements OnInit {

  contactList:any;
  userDetails:any;
  user:any;

  submitted:boolean=false;
  formGroup:FormGroup;
  replyFormGroup:FormGroup;
  
  // Separate column definitions for active and replied tables
  activeColumnDefs: ColDef[];
  repliedColumnDefs: ColDef[];
  
  private activeGridApi: any;
  private activeGridColumnApi: any;
  private repliedGridApi: any;
  private repliedGridColumnApi: any;
  
  // Separate row data for active and replied contacts
  activeRowData: any = [];
  repliedRowData: any = [];
  
  editedCellData: any;
  selectedContact: any = null;
  isReplySectionVisible: boolean = false;
  replySubmitted: boolean = false;
  replyMessage: string = '';
  
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  
  constructor(private formBuilder:FormBuilder,private spinner:SpinnerService,
    private aapi: AdminApiService,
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
      
      this.replyFormGroup = this.formBuilder.group({
        replyMessage: ['', [Validators.minLength(2)]],
        contactId: [0]
      });
      
      // Column definitions for ACTIVE contacts (with reply button)
      this.activeColumnDefs = [
        {
          headerName: 'S.No', valueGetter:"node.rowIndex+1",
          sortable: true,
          filter: true,
          width:90,
        },
        { headerName: 'Name', field: 'name', sortable: true, filter: true,width:500 },
        { headerName: 'Email', field: 'email', sortable: true, filter: true,width:250},
        { headerName: 'Mobile', field: 'mobile', sortable: true, filter: true, width:100 },
        { headerName: 'Description', field: 'description', sortable: true, filter: true, width:160,autoHeight:true,wrapText:true },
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
      
      // Column definitions for REPLIED contacts (without reply button)
      this.repliedColumnDefs = [
        {
          headerName: 'S.No', valueGetter:"node.rowIndex+1",
          sortable: true,
          filter: true,
          width:90,
        },
        { headerName: 'Name', field: 'name', sortable: true, filter: true,width:500 },
        { headerName: 'Email', field: 'email', sortable: true, filter: true,width:250},
        { headerName: 'Mobile', field: 'mobile', sortable: true, filter: true, width:100 },
        { headerName: 'Description', field: 'description', sortable: true, filter: true, width:160,autoHeight:true,wrapText:true },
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

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }
  
  get rf(): { [key: string]: AbstractControl } {
    return this.replyFormGroup.controls;
  }
  
  onActiveGridReady(params: any) {
    this.activeGridApi = params.api;
    this.activeGridColumnApi = params.gridColumnApi;
  }
  
  onRepliedGridReady(params: any) {
    this.repliedGridApi = params.api;
    this.repliedGridColumnApi = params.gridColumnApi;
  }
  
  onReplyClick(contactData: any) {
    this.selectedContact = contactData;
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

    if (!this.selectedContact) {
      this.notifyService.showError("Error", "No contact selected");
      return;
    }

    this.spinner.show();
    
    const emailData = {
      to: this.selectedContact.email,
      subject: 'Re: Your Contact Form Submission - Port Blair Project',
      message: this.replyMessage,
      contactId: this.selectedContact.id,
      replyContent: this.replyMessage,
      contactData: {
        name: this.selectedContact.name,
        email: this.selectedContact.email,
        mobile: this.selectedContact.mobile,
        description: this.selectedContact.description,
        status: this.selectedContact.status,
        id: this.selectedContact.id
      }
    };
    
    console.log('Sending email data:', emailData);

    this.aapi.saveContactFormReply(emailData).subscribe((res) => {
      this.spinner.hide();
      if (res.status) {
        this.notifyService.showSuccess("Success", "Email sent successfully to " + this.selectedContact.email);
        this.resetReplySection();
        // Refresh the data to show updated status
        this.getContactFormList();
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
    this.selectedContact = null;
    this.replySubmitted = false;
    this.replyMessage = '';
  }
  
  getContactFormList(){
    this.submitted = true;

    let sdate = this.formGroup.controls['startDate'].value;
    let edate = this.formGroup.controls['endDate'].value;

    if (this.formGroup.invalid) {
      return;
    }
    this.spinner.show();

    this.aapi.getContactFormBetweenStartAndEndDates(sdate,edate).subscribe((res)=>{
      this.submitted = false;
      this.spinner.show();
      setTimeout(() => {
        this.spinner.hide();
        if (res.status) {
          this.contactList = res.response;
          
          // Separate data based on status
          this.activeRowData = res.response.filter((contact: any) => 
            contact.status === 'ACTIVE' || !contact.status || contact.status === ''
          );
          
          this.repliedRowData = res.response.filter((contact: any) => 
            contact.status === 'REPLIED'
          );
          
          console.log('Active contacts:', this.activeRowData);
          console.log('Replied contacts:', this.repliedRowData);
          
          this.notifyService.showSuccess("Success",res.message);        
        }else if (res.status == 'fail'){
          this.notifyService.showError('Failed', res.message);
        }
      },400);
    })
  }
  printPage(): void {
  // Generate dummy data
  const dummyData = this.generateDummyContactData();
  
  const printWindow = window.open('', '_blank', 'width=1000,height=700');
  if (!printWindow) {
    this.notifyService.showError("Error", "Please allow pop-ups for printing");
    return;
  }

  const html = `
    <html>
      <head>
        <title>Contact Form Report</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background: white;
            color: #333;
          }
          .print-header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #333;
          }
          .print-title {
            font-size: 24px;
            font-weight: bold;
            color: #2c3e50;
            margin: 0;
          }
          .summary-stats {
            display: flex;
            justify-content: space-around;
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 5px;
          }
          .stat-item {
            text-align: center;
          }
          .stat-number {
            font-size: 24px;
            font-weight: bold;
            color: #2c3e50;
          }
          .section-title {
            font-size: 18px;
            font-weight: bold;
            color: #2c3e50;
            margin: 25px 0 15px 0;
            padding-bottom: 5px;
            border-bottom: 1px solid #ccc;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 12px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }
          th {
            background-color: #34495e;
            color: white;
            font-weight: bold;
          }
          tr:nth-child(even) {
            background-color: #f8f9fa;
          }
          .status-active {
            color: #e74c3c;
            font-weight: bold;
          }
          .status-replied {
            color: #27ae60;
            font-weight: bold;
          }
          .print-footer {
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #ddd;
            text-align: center;
            color: #7f8c8d;
            font-size: 12px;
          }
          @media print {
            body { margin: 0; }
            .summary-stats {
              background: #f8f9fa !important;
            }
            th {
              background: #34495e !important;
              color: white !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-header">
          <h1 class="print-title">Contact Form Report</h1>
          <p>Generated on ${new Date().toLocaleDateString()}</p>
        </div>

        <div class="summary-stats">
          <div class="stat-item">
            <div class="stat-number">${dummyData.activeContacts.length + dummyData.repliedContacts.length}</div>
            <div>Total Contacts</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">${dummyData.activeContacts.length}</div>
            <div>Pending Replies</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">${dummyData.repliedContacts.length}</div>
            <div>Replied</div>
          </div>
        </div>

        ${dummyData.activeContacts.length > 0 ? `
          <div class="section-title">Pending Replies (${dummyData.activeContacts.length})</div>
          <table>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${dummyData.activeContacts.map((contact: any, index: number) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${contact.name}</td>
                  <td>${contact.email}</td>
                  <td>${contact.mobile}</td>
                  <td>${contact.description}</td>
                  <td class="status-active">${contact.status}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        ${dummyData.repliedContacts.length > 0 ? `
          <div class="section-title">Replied Contacts (${dummyData.repliedContacts.length})</div>
          <table>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Description</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${dummyData.repliedContacts.map((contact: any, index: number) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${contact.name}</td>
                  <td>${contact.email}</td>
                  <td>${contact.mobile}</td>
                  <td>${contact.description}</td>
                  <td class="status-replied">${contact.status}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        <div class="print-footer">
          <p>Generated by Admin Portal - Contact Management System</p>
        </div>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.focus();
  
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 500);
}

generateDummyContactData(): any {
  // Dummy data array objects
  const activeContacts = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      mobile: '+1-555-0101',
      description: 'Interested in learning more about your services and pricing. Could you please send me the detailed brochure?',
      status: 'ACTIVE'
    },
    {
      id: 2,
      name: 'Maria Garcia',
      email: 'maria.garcia@example.com',
      mobile: '+1-555-0102',
      description: 'I have a question regarding the technical specifications of your product. Need clarification on compatibility issues.',
      status: 'ACTIVE'
    },
    {
      id: 3,
      name: 'Robert Johnson',
      email: 'robert.j@example.com',
      mobile: '+1-555-0103',
      description: 'Requesting a demo of your software platform. Please schedule a call at your earliest convenience.',
      status: 'ACTIVE'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      mobile: '+1-555-0104',
      description: 'Complaint regarding delayed service response. My ticket has been pending for 5 days without update.',
      status: 'ACTIVE'
    }
  ];

  const repliedContacts = [
    {
      id: 5,
      name: 'Jennifer Lee',
      email: 'jennifer.lee@example.com',
      mobile: '+1-555-0105',
      description: 'Technical support required for installation issue. Getting error code during setup.',
      status: 'REPLIED'
    },
    {
      id: 6,
      name: 'Michael Chen',
      email: 'michael.chen@example.com',
      mobile: '+1-555-0106',
      description: 'Partnership inquiry for reseller program. Our company would like to become an authorized reseller.',
      status: 'REPLIED'
    },
    {
      id: 7,
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      mobile: '+1-555-0107',
      description: 'Feedback on your mobile application. Great features but experiencing performance issues.',
      status: 'REPLIED'
    }
  ];

  return {
    activeContacts: activeContacts,
    repliedContacts: repliedContacts
  };
}
}