import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';
import { AppRoutingModule } from './app-routing.module';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { PropertyTaxComponent } from './services/property-tax/property-tax.component';
import { CommercialWaterComponent } from './services/commercial-water/commercial-water.component';
import { WaterAndConservancyComponent } from './services/water-and-conservancy/water-and-conservancy.component';
import { ShopRentComponent } from './services/shop-rent/shop-rent.component';
import { OnlineServicesComponent } from './services/online-services/online-services.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ServicesDashboardComponent } from './services/services-dashboard/services-dashboard.component';
import { HttpClientModule } from '@angular/common/http';
import { MasterInformationComponent } from './admin/master-information/master-information.component';
import { AssessmentComponent } from './admin/assessment/assessment.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CensusComponent } from './census/census.component';
import { CityMapComponent } from './city-map/city-map.component';
import { NewsUpdatesComponent } from './news-updates/news-updates.component';
import { DatePipe } from '@angular/common';
import { MasterPlanComponent } from './master-plan/master-plan.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { ImportantLinksComponent } from './important-links/important-links.component';
import { ScreenReaderComponent } from './screen-reader/screen-reader.component';
import { TourismComponent } from './tourism/tourism.component';
import { GalleryComponent } from './gallery/gallery.component';
import { AboutPbsplComponent } from './about-pbspl/about-pbspl.component';
import { CityProfileComponent } from './city-profile/city-profile.component';
import { DirectorsComponent } from './directors/directors.component';
import { FaqComponent } from './faq/faq.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { DisclaimerComponent } from './disclaimer/disclaimer.component';
// import { jqxSchedulerModule } from 'jqwidgets-ng/jqxscheduler';
import { CorporationComponent } from './corporation/corporation.component';
import { ShareholdersPatternComponent } from './shareholders-pattern/shareholders-pattern.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { SocialMediaComponent } from './social-media/social-media.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { MessageFromCeoComponent } from './message-from-ceo/message-from-ceo.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
// import { AdminSliderComponent } from './admin-slider/admin-slider.component';
import { AdminHeaderComponent } from './admin-header/admin-header.component';
import { AdminFooterComponent } from './admin-footer/admin-footer.component';
import { GalleryUploadsComponent } from './admin/gallery-uploads/gallery-uploads.component';
import { ContactFormReportComponent } from './admin/contact-form-report/contact-form-report.component';
import { FeedbackFormReportComponent } from './admin/feedback-form-report/feedback-form-report.component';
import { GalleryCategoryComponent } from './admin/gallery-category/gallery-category.component';
import { TendersComponent } from './admin/tenders/tenders.component';
import { BtnCellRendererComponent } from './ui-comp/btn-cell-renderer/btn-cell-renderer.component';
import { AgGridModule } from 'ag-grid-angular';
import { BoardOfDirectorsComponent } from './admin/board-of-directors/board-of-directors.component';
import { ImageCellRendererComponent } from './ui-comp/image-cell-renderer/image-cell-renderer.component';
import { ShowTendersComponent } from './show-tenders/show-tenders.component';
import { NgHttpLoaderModule } from 'ng-http-loader';
import { CareerAndTrainingComponent } from './admin/career-and-training/career-and-training.component';
import { NewsCreationComponent } from './admin/news-creation/news-creation.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { SiteMapComponent } from './site-map/site-map.component';
import { EventsComponent } from './admin/events/events.component';
import { ShowEventsComponent } from './show-events/show-events.component';
import { TouristPlacesComponent } from './admin/tourist-places/tourist-places.component';
import { InvestmentsComponent } from './investments/investments.component';
import { TrainingComponent } from './training/training.component';
import { EmpanelmentComponent } from './empanelment/empanelment.component';
import { CareersComponent } from './careers/careers.component';
import { CreationOfInvestmentsComponent } from './admin/creation-of-investments/creation-of-investments.component';
import { CreationOfTrainingComponent } from './admin/creation-of-training/creation-of-training.component';
import { CreationOfEmpanelmentComponent } from './admin/creation-of-empanelment/creation-of-empanelment.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';
import { NotificationsComponent } from './admin/notifications/notifications.component';
import { ShowNotificationsComponent } from './show-notifications/show-notifications.component';
import { ServicesHomeComponent } from './services/services-home/services-home.component';
import { CeoMessageComponent } from './ceo-message/ceo-message.component';
import { environment } from '../environments/environment';
import { RecaptchaModule } from 'ng-recaptcha';
import { KeyPersonnelComponentAdmin } from './admin/key-personnel-admin/key-personnel-admin.component';
// import { RECAPTCHA_SETTINGS, RecaptchaFormsModule, RecaptchaModule, RecaptchaSettings } from 'ng-recaptcha';

declare global {
  interface Window {
    google: any;
  }
}
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    FooterComponent,
    LoginComponent,
    RegisterComponent,
    PropertyTaxComponent,
    CommercialWaterComponent,
    WaterAndConservancyComponent,
    ShopRentComponent,
    OnlineServicesComponent,
    ServicesDashboardComponent,
    MasterInformationComponent,
    AssessmentComponent,
    CensusComponent,
    CityMapComponent,
    NewsUpdatesComponent,
    MasterPlanComponent,
    ContactUsComponent,
    ImportantLinksComponent,
    ScreenReaderComponent,
    TourismComponent,
    GalleryComponent,
    FaqComponent,
    AboutPbsplComponent,
    CityProfileComponent,
    DirectorsComponent,
    PrivacyPolicyComponent,
    DisclaimerComponent,
    CorporationComponent,
    ShareholdersPatternComponent,
    ContactFormComponent,
    SocialMediaComponent,
    FeedbackComponent,
    MessageFromCeoComponent,
    AdminDashboardComponent,
    UserDashboardComponent,
    // AdminSliderComponent,
    AdminHeaderComponent,
    AdminFooterComponent,
    GalleryUploadsComponent,
    ContactFormReportComponent,
    FeedbackFormReportComponent,
    GalleryCategoryComponent,
    TendersComponent,
    GalleryCategoryComponent,
    BtnCellRendererComponent,
    BoardOfDirectorsComponent,
    ImageCellRendererComponent,
    ShowTendersComponent,
    CareerAndTrainingComponent,
    NewsCreationComponent,
    SiteMapComponent,
    EventsComponent,
    ShowEventsComponent,
    TouristPlacesComponent,
    InvestmentsComponent,
    TrainingComponent,
    EmpanelmentComponent,
    CareersComponent,
    CreationOfInvestmentsComponent,
    CreationOfTrainingComponent,
    CreationOfEmpanelmentComponent,
    AdminHomeComponent,
    NotificationsComponent,
    ShowNotificationsComponent,
    ServicesHomeComponent,
    CeoMessageComponent,
    KeyPersonnelComponentAdmin

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    ToastrModule.forRoot(),
    BrowserAnimationsModule,
    AgGridModule,
    PdfViewerModule,
    // jqxSchedulerModule,
    NgHttpLoaderModule.forRoot(),
    FullCalendarModule, 
    RecaptchaModule,
    // RecaptchaFormsModule,

   
  ],
  providers: [DatePipe,
    // {
    //   provide: RECAPTCHA_SETTINGS,
    //   useValue: {
    //     siteKey: environment.recaptcha.siteKey,
    //   } as RecaptchaSettings,
    // },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
