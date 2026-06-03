import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GetLanguageDataService } from '../get-language-data.service';
import { AdminApiService } from '../admin-api.service';
import { NotificationService } from '../notification.service';
import { ColDef } from 'ag-grid-community';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import Swal from 'sweetalert2';
import { SpinnerService } from '../spinner.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent implements OnInit {

  textarea: any;
  userDetails: any;
  user: any;
  contactListByUserId: any = [];

  contactList: any;
  buttonName: any = "Submit";
  languageData: any;
  formGroup: FormGroup;
  submitted: any = false;
  rowData: any = [];
  columnDefs: ColDef[];
  editedCellData: any;
  private gridApi: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent
  }
  gridColumnApi: any;
  captchaResolved = false;
  token: any;

  dlength: any = '5000';
  len: any;

  constructor(private router: Router,
    private languageDataService: GetLanguageDataService,
    private formBuilder: FormBuilder,
    private aapi: AdminApiService,
    private notifyService: NotificationService, 
    private spinner: SpinnerService,) {

    this.token = environment.recaptcha.siteKey;
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 400);

    this.languageDataService.getSelectedLanguageData().subscribe((res: any) => {
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.formGroup = this.formBuilder.group({
      id: 0,
      name: ['', [Validators.required]],
      mobile: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],
      description: ['', [Validators.required, Validators.maxLength(5000)]],
      status: 'ACTIVE',
    });

    this.columnDefs = [
      {
        headerName: 'S.No', valueGetter: "node.rowIndex+1",
        sortable: true,
        filter: true,
        width: 90,
      },
      { headerName: 'Name', field: 'name', sortable: true, filter: true, },
      { headerName: 'Mobile', field: 'mobile', sortable: true, filter: true, },
      { headerName: 'Email', field: 'email', sortable: true, filter: true, },
      { headerName: 'Description', field: 'description', sortable: true, filter: true, },
      { headerName: 'Status', field: 'status', sortable: true, filter: true, editable: true, },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            let data = field.data;
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['name'].setValue(data.name);
            this.formGroup.controls['mobile'].setValue(data.mobile);
            this.formGroup.controls['email'].setValue(data.email);
            this.formGroup.controls['description'].setValue(data.description);
            this.formGroup.controls['status'].setValue(data.status);
          },
          label: "Edit"
        },
        minWidth: 150,
      }
    ];
    
    this.getContactFormList();
    this.user = localStorage.getItem('user');
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getContactFormList();
  }

  get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  ngOnInit(): void {
    // Load data when component initializes
    this.getContactFormList();
  }

  resolvedCaptcha(resp: any){
    console.log(resp);
    this.captchaResolved = true;
  }

  getContactFormList() {
    this.spinner.show();
    this.aapi.getContactForm().subscribe((res) => {
      console.log("API Response:", res);
      this.spinner.hide();
      
      if (res.status) {
        this.contactList = res.response;
        this.rowData = res.response;
        
        // Refresh the grid if it's already initialized
        if (this.gridApi) {
          this.gridApi.setRowData(this.rowData);
        }
      } else if (res.status == 'fail') {
        this.notifyService.showError('Failed', res.message);
        this.rowData = []; // Set empty array on failure
      }
    }, error => {
      this.spinner.hide();
      this.notifyService.showError('Error', 'Failed to load contact forms');
      console.error('Error loading contact forms:', error);
    });
  }

  discriptionlength() {
    let discription = this.formGroup.controls['description'].value;
    this.len = this.dlength - discription.length;
  }

  lengthReset() {
    this.len = null;
  }

  submit(formData: any) {
    this.submitted = true;

    // Check if captcha is resolved
    if (!this.captchaResolved) {
      this.notifyService.showError('Error', 'Please complete the captcha verification');
      return;
    }

    if (this.formGroup.invalid) {
      this.notifyService.showError('Error', 'Please fill all required fields correctly');
      return;
    }

    console.log('Form Data to be submitted:', formData);

    this.spinner.show();
    this.aapi.saveContactForm(formData).subscribe({
      next: (res) => {
        console.log('API Response:', res);
        this.submitted = false;

        if (res.status) {
          this.buttonName = "Submit";
          this.captchaResolved = false; // Reset captcha after successful submission
          Swal.fire({
            title: 'Contact',
            text: 'Submitted Successfully',
            icon: 'success',
            confirmButtonText: 'OK'
          });
          this.spinner.hide();
          this.len = null;
          this.formGroup.reset();
          this.formGroup.controls['id'].setValue(0);
          this.formGroup.controls['status'].setValue('ACTIVE');
          
          // Pass the complete form data for email
          this.sendResponse(formData);
        } else {
          this.notifyService.showError('Failed', res.message || 'Submission failed');
          this.spinner.hide();
        }
      },
      error: (error) => {
        console.error('API Error:', error);
        this.spinner.hide();
        this.notifyService.showError('Error', 'Failed to submit form. Please try again.');
      }
    });
  }

  sendResponse(formData: any){
    // Create proper email request object
    const emailRequest = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    };

    this.aapi.sendContactFormEmail(emailRequest).subscribe((res)=>{
      if(res.status){
        console.log("Mail sent successfully");
      } else {
        console.log("Error in sending mail:", res.message);
      }
    });
  }
}