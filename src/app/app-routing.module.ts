import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { PropertyTaxComponent } from './services/property-tax/property-tax.component';
import { OnlineServicesComponent } from './services/online-services/online-services.component';
import { ShopRentComponent } from './services/shop-rent/shop-rent.component';
import { WaterAndConservancyComponent } from './services/water-and-conservancy/water-and-conservancy.component';
import { CommercialWaterComponent } from './services/commercial-water/commercial-water.component';
import { ServicesDashboardComponent } from './services/services-dashboard/services-dashboard.component';
import { MasterInformationComponent } from './admin/master-information/master-information.component';
import { AssessmentComponent } from './admin/assessment/assessment.component';
import { CityMapComponent } from './city-map/city-map.component';
import { NewsUpdatesComponent } from './news-updates/news-updates.component';
import { CensusComponent } from './census/census.component';
import { MasterPlanComponent } from './master-plan/master-plan.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { ImportantLinksComponent } from './important-links/important-links.component';
import { ScreenReaderComponent } from './screen-reader/screen-reader.component';
import { TourismComponent } from './tourism/tourism.component';
import { GalleryComponent } from './gallery/gallery.component';
import { KeyPersonnelComponent } from './key-personnel/key-personnel.component';
import { AboutPbsplComponent } from './about-pbspl/about-pbspl.component';
import { CityProfileComponent } from './city-profile/city-profile.component';
import { DirectorsComponent } from './directors/directors.component'
import { FaqComponent } from './faq/faq.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { DisclaimerComponent } from './disclaimer/disclaimer.component';
import { CorporationComponent } from './corporation/corporation.component';
import { ShareholdersPatternComponent } from './shareholders-pattern/shareholders-pattern.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { SocialMediaComponent } from './social-media/social-media.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { MessageFromCeoComponent } from './message-from-ceo/message-from-ceo.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { GalleryUploadsComponent } from './admin/gallery-uploads/gallery-uploads.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { ContactFormReportComponent } from './admin/contact-form-report/contact-form-report.component';
import { FeedbackFormReportComponent } from './admin/feedback-form-report/feedback-form-report.component';
import { GalleryCategoryComponent } from './admin/gallery-category/gallery-category.component';
import { TendersComponent } from './admin/tenders/tenders.component';
import { BoardOfDirectorsComponent } from './admin/board-of-directors/board-of-directors.component';
import { ShowTendersComponent } from './show-tenders/show-tenders.component';
import { CareerAndTrainingComponent } from './admin/career-and-training/career-and-training.component';
import { NewsCreationComponent } from './admin/news-creation/news-creation.component';
import { CalendarEventsComponent } from './calendar-events/calendar-events.component';
import { SiteMapComponent } from './site-map/site-map.component';
import { EventsComponent } from './admin/events/events.component';
import { ShowEventsComponent } from './show-events/show-events.component';
import { TouristPlacesComponent } from './admin/tourist-places/tourist-places.component';
import { TrainingComponent } from './training/training.component';
import { InvestmentsComponent } from './investments/investments.component';
import { EmpanelmentComponent } from './empanelment/empanelment.component';
import { CareersComponent } from './careers/careers.component';
import { CreationOfEmpanelmentComponent } from './admin/creation-of-empanelment/creation-of-empanelment.component';
import { CreationOfInvestmentsComponent } from './admin/creation-of-investments/creation-of-investments.component';
import { CreationOfTrainingComponent } from './admin/creation-of-training/creation-of-training.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';
import { NotificationsComponent } from './admin/notifications/notifications.component';
import { ShowNotificationsComponent } from './show-notifications/show-notifications.component';
import { MissionVissionComponent } from './mission-vission/mission-vission.component';
import { ServicesHomeComponent } from './services/services-home/services-home.component';
import { CeoMessageComponent } from './ceo-message/ceo-message.component';
import { KeyPersonnelComponentAdmin } from './admin/key-personnel-admin/key-personnel-admin.component';
const routes: Routes = [
  { path: '', component: UserDashboardComponent},
  // { path: 'login', component: LoginComponent },
  { path:"admin-login", component:LoginComponent },

  { path:"user-dashboard",component:UserDashboardComponent,
    children:[
          {
            path:"home", component:HomeComponent
          },
          {
            path:"city-map",component:CityMapComponent
          },
          {
            path: 'master-plan',
            component: MasterPlanComponent,
          },
          {
            path: 'important-links',
            component: ImportantLinksComponent,
          },
          {
            path: 'news-updates',
            component: NewsUpdatesComponent,
          },
          {
            path:'message-from-ceo',
            component: MessageFromCeoComponent,
          },
          {
            path: 'screen-reader',
            component: ScreenReaderComponent,
          },
          {
            path: 'about-pbspl',
            component: AboutPbsplComponent,
          },
          {
            path: 'city-profile',
            component: CityProfileComponent,
          },
          {
            path: 'shareholders-pattern',
            component: ShareholdersPatternComponent,
          },  
          {
            path: 'census',
            component: CensusComponent,
          },
          {
            path: 'show-events',
            component: ShowEventsComponent,
          },
          {
            path: 'contact-us',
            component: ContactUsComponent,
          },
          {
            path: 'contact-form',
            component:ContactFormComponent,
          },
          {
            path: 'social-media',
            component:SocialMediaComponent,
          },
          {
            path: 'feedback',
            component:FeedbackComponent,
          },
          
          {
            path: 'tourism',
            component: TourismComponent,
          },
          {
            path: 'gallery',
            component: GalleryComponent,
          },
          {
            path:'corporation',
            component:CorporationComponent,
          },
        
          {
            path: 'faq',
            component: FaqComponent,
          },
        
          {
            path:'directors',
            component:DirectorsComponent,
          },
          
          {
            path: 'key-personnel',
            component:KeyPersonnelComponent,
          },
          {
            path: 'privacy-policy',
            component:PrivacyPolicyComponent,
          },
          {
            path: 'disclaimer',
            component:DisclaimerComponent,
          },
          {
            path: 'show-tenders',
            component:ShowTendersComponent,
          },
          {
            path: 'training',
            component:TrainingComponent,
          },
          {
            path: 'investments',
            component:InvestmentsComponent,
          },
          {
            path: 'empanelment',
            component:EmpanelmentComponent,
          },
          {
            path: 'careers',
            component:CareersComponent,
          },
          {
            path: 'site-map',
            component:SiteMapComponent,
          },
          {
            path: 'show-notifications',
            component:ShowNotificationsComponent,
          },
          {
            path: 'property-tax',
            component: PropertyTaxComponent,
          },   
          {
            path: 'water-and-conservancy',
            component: WaterAndConservancyComponent,
          }, 
          {
            path: 'commercial-water',
            component: CommercialWaterComponent,
          },   
          {
            path: 'shop-rent',
            component: ShopRentComponent,
          }, 
          {
            path: 'master-information',
            component: MasterInformationComponent,
          },
          {
            path: 'assessment',
            component: AssessmentComponent,
          },

          
         {
          path:'mission-vission',
          component:MissionVissionComponent,
        },
         {
        path: 'services',   
        component:ServicesDashboardComponent,
        children: [ 
          {
            path: 'home',
            component: ServicesHomeComponent,
          }, 
          {
            path: 'property-tax',
            component: PropertyTaxComponent,
          },   
          {
            path: 'water-and-conservancy',
            component: WaterAndConservancyComponent,
          }, 
          {
            path: 'commercial-water',
            component: CommercialWaterComponent,
          },   
          {
            path: 'shop-rent',
            component: ShopRentComponent,
          }, 
          {
            path: 'master-information',
            component: MasterInformationComponent,
          },
          {
            path: 'assessment',
            component: AssessmentComponent,
          },
          
          // { path: '', redirectTo: 'home', pathMatch: 'full' },
        ],
      },
    ]
  },
 

  // { path:"admin-dashboard", component:AdminDashboardComponent, },

  {
    path:"admin-dashboard",
    component:AdminDashboardComponent,
    children:[

      {
        path:'admin-home',
        component:AdminHomeComponent

      },
      {
        path:'news-updates',
        component:NewsUpdatesComponent
      },
      {
        path:'file-upload',
        component:GalleryUploadsComponent
      },
      {
        path:"city-map",
        component:CityMapComponent
      },
      {
        path:"contact-form-report",
        component:ContactFormReportComponent
      },
      {
        path:"feedback-form-report",
        component:FeedbackFormReportComponent
      },
      {
        path:"gallery-category",
        component:GalleryCategoryComponent
      },
      {
        path:"events",
        component:EventsComponent
      },
      {
        path:"tenders",
        component:TendersComponent
      },
      {
        path: 'board-of-directors',
        component: BoardOfDirectorsComponent,
      },
      {
        path: 'notifications',
        component: NotificationsComponent,
      },
      {
        path: 'ceo-message',
        component: CeoMessageComponent,
      },

      {
        path:"news-creation",
        component:NewsCreationComponent
       
      },
      {
        path: 'calendar-events',
        component: CalendarEventsComponent
      },
      {
        path:"career-and-training",
        component:CareerAndTrainingComponent,
      },
      {
        path: 'tourist-places',
        component: TouristPlacesComponent,
      },
      
      {
        path: 'creation-of-empanelment',
        component: CreationOfEmpanelmentComponent,
      },

      {
        path: 'creation-of-investments',
        component: CreationOfInvestmentsComponent,
      },

      {
        path: 'creation-of-training',
        component: CreationOfTrainingComponent,
      },

      {
        path: 'key-personnel',
        component: KeyPersonnelComponentAdmin,
      },
     

    ]
  },

  


  // { path: 'home', component: HomeComponent },
  {
    path: 'services-home',
    component: ServicesHomeComponent,
  },
  {
    path: 'city-map',
    component: CityMapComponent,
  }, 
  {
    path: 'master-plan',
    component: MasterPlanComponent,
  },
  {
    path: 'important-links',
    component: ImportantLinksComponent,
  },
  {
    path: 'news-updates',
    component: NewsUpdatesComponent,
  },
  {
    path:'message-from-ceo',
    component: MessageFromCeoComponent,
  },
  {
    path: 'screen-reader',
    component: ScreenReaderComponent,
  },
  {
    path: 'about-pbspl',
    component: AboutPbsplComponent,
  },
  {
    path: 'city-profile',
    component: CityProfileComponent,
  },
  {
    path: 'shareholders-pattern',
    component: ShareholdersPatternComponent,
  },  
  {
    path: 'census',
    component: CensusComponent,
  },
  {
    path: 'contact-us',
    component: ContactUsComponent,
  },
  {
    path: 'contact-form',
    component:ContactFormComponent,
  },
  {
    path: 'social-media',
    component:SocialMediaComponent,
  },
  {
    path: 'feedback',
    component:FeedbackComponent,
  },
  
  {
    path: 'tourism',
    component: TourismComponent,
  },
  {
    path: 'gallery',
    component: GalleryComponent,
  },
  {
    path:'corporation',
    component:CorporationComponent,
  },

  {
    path: 'faq',
    component: FaqComponent,
  },
  

  {
    path:'directors',
    component:DirectorsComponent,
  },
  
  {
    path: 'key-personnel',
    component:KeyPersonnelComponent,
  },
  {
    path: 'privacy-policy',
    component:PrivacyPolicyComponent,
  },
  {
    path: 'disclaimer',
    component:DisclaimerComponent,
  },

  

 


];

@NgModule({
  imports: [RouterModule.forRoot(routes,{useHash:true})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
