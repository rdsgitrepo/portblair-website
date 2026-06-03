import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { GetLanguageDataService } from '../get-language-data.service';
import { Router } from '@angular/router';
import { AdminApiService } from '../admin-api.service';
import { NotificationService } from '../notification.service';
import { ColDef } from 'ag-grid-community';
import { BtnCellRendererComponent } from 'src/app/ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import Swal from 'sweetalert2'
import { SpinnerService } from '../spinner.service';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {

  token: any;
  languageData: any;
  formGroup: FormGroup;
  submitted: any=false;
  buttonName:any = "Submit";
  columnDefs: ColDef[];
  private gridApi: any;
  private gridColumnApi: any;
  rowData: any;
  editedCellData: any;
  frameworkComponents = {
    btnCellRenderer: BtnCellRendererComponent,
  };
  feedbackList:any=[];
  userDetails: any;
  user: any;
  feedbackListByUserId: any=[];
  captchaResolved = false;
  constructor(private router:Router,
              private languageDataService:GetLanguageDataService,
              private formBuilder: FormBuilder,
              private aapi:AdminApiService,
              private notifyService:NotificationService,
              private spinner:SpinnerService,
             ) {
                this.token = environment.recaptcha.siteKey;
                this.spinner.show();
                setTimeout(() => {
                  this.spinner.hide();
                },400);

    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();

    this.formGroup = this.formBuilder.group({
      id:0,
      name:['',[Validators.required]],
      // mobile:['',[Validators.required,Validators.minLength(10)]],
      email:['',[Validators.required,Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],
      message:['',[Validators.required]],
      
    });
    this.columnDefs = [
      {
        headerName: 'S.No', valueGetter:"node.rowIndex+1",
        sortable: true,
        filter: true,
        width:90,
      },
      
      { headerName: 'Name', field: 'name', sortable: true, filter: true,width:170 },
      { headerName: 'Email', field: 'email', sortable: true, filter: true,width:150},
      { headerName: 'Message', field: 'message', sortable: true, filter: true, width:180 },
      {
        headerName: 'Status',
        field: 'status',
        sortable: true,
        filter: true,
        editable: true,
        width:100
      },
      {
        headerName: 'Action',
        cellRenderer: 'btnCellRenderer',
        cellRendererParams: {
          clicked: (field: any) => {
            console.log(field.data);
            this.buttonName = "Update";
            let data = field.data;
            this.editedCellData = field;
            this.formGroup.controls['id'].setValue(data.id);
            this.formGroup.controls['name'].setValue(data.name);
            this.formGroup.controls['email'].setValue(data.email);
            this.formGroup.controls['message'].setValue(data.message);
            this.formGroup.controls['status'].setValue('ACTIVE');
  
          },
          label:"Edit"
        },
        minWidth: 150,
      },
    ]
    this.getFeedbackFormList();
   }

   get f(): { [key: string]: AbstractControl } {
    return this.formGroup.controls;
  }

  public send(form: NgForm): void {
    if (form.invalid) {
      for (const control of Object.keys(form.controls)) {
        form.controls[control].markAsTouched();
      }
      return;
    }

    console.debug(`Token [${this.token}] generated`);
  }

  ngOnInit(): void {
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.gridColumnApi = params.gridColumnApi;
    this.getFeedbackFormList();
  }

  getFeedbackFormList(){
    // this.aapi.getFeedbackForm().subscribe((res)=>{
    //     if (res.status) {
    //       this.feedbackList = res.response;
    //       this.rowData = res.response;
    //       console.log(this.feedbackList,"feedbackList");          
    //     }else if (res.status == 'fail'){
    //       this.notifyService.showError('Failed', res.message);
    //     }
    //   })
  }

  resolvedCaptcha(resp: any){
    console.log(resp);
    this.captchaResolved = true;
  }

  submit(formData:any){
    this.submitted=true;
    
    if (this.formGroup.invalid) {
      return;
    }
    console.log(formData,"---Form group");
    this.spinner.show();
    this.aapi.saveFeedbackForm(formData).subscribe((res)=>{
      console.log(res,"save response");
      this.submitted = false;
      if(res.status){
        this.captchaResolved = false;
        this.getFeedbackFormList();
        this.buttonName = "Submit";
        Swal.fire({
          title: 'Feedback',
          text: 'Submitted Successfully',
          icon: 'info',
          confirmButtonText: 'OK'
        });
        this.len = null;
        this.spinner.hide();

        this.formGroup.reset();
        //this.notifyService.showSuccess("Success",res.message);
      }
    })
  }

  dlength:any = '5000';
  len:any;

  discriptionlength(){
    let discription = this.formGroup.controls['message'].value;
    this.len = this.dlength -  discription.length;
  }
  lengthReset(){
    this.len = null;
  }
}
