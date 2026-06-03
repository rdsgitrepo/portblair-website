import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { LoadingService } from '../loading.service';
import { ApiService } from '../api.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { SpinnerService } from '../spinner.service';
import { AdminApiService } from '../admin-api.service';
import { GoogleTranslateService } from '../google-translate.service';

declare var jQuery:any;
declare var window:any;
declare var lgZoom:any, lgThumbnail:any, welcomeSlide:any, $:any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  isLoginButtonHidden:boolean = true;

  errTxt = '';
  navigateUrl='';
  submitted = false;
  loginForm:any = {
    mobile:'',
    password:''
  }
  languageData: any;
  news:any = [];
  constructor(private router:Router,public loader:LoadingService,private api:ApiService,
              private languageDataService:GetLanguageDataService,private spinner:SpinnerService,
              public aapi:AdminApiService,public gts:GoogleTranslateService
              ) {
      console.log("---Default Language Selection");
      let lng = localStorage.getItem('language');
      if(!lng){
        localStorage['language'] = "english";
      }

      
      

      setTimeout(()=>{
        
        this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
          this.languageData = res;
          console.log(this.languageData,"---Language Service initiated ");
        });
      },400);  

      setTimeout(()=>{
        this.gts.loadScript();
        
        this.welcomeSlide();
        // (function () {
        //   'use strict'
    
        //   // Fetch all the forms we want to apply custom Bootstrap validation styles to
        //   var forms = document.querySelectorAll('.needs-validation')
    
        //   // Loop over them and prevent submission
        //   Array.prototype.slice.call(forms)
        //       .forEach(function (form) {
        //           form.addEventListener('submit', function (event:any) {
        //               if (!form.checkValidity()) {
        //                   event.preventDefault()
        //                   event.stopPropagation()
        //               }
    
        //               form.classList.add('was-validated')
        //           }, false)
        //       })
        // })();
        $("#animated-thumbnails-gallery")
        .justifiedGallery({
            captions: true,
            lastRow: "hide",
            rowHeight: 180,
            margins: 5
        })
        .on("jg.complete", function () {
          console.log('okay')
            window.lightGallery(
                document.getElementById("animated-thumbnails-gallery"), {
                autoplayFirstVideo: true,
                pager: true,
                galleryId: "nature",
                plugins: [lgZoom, lgThumbnail],
                mobileSettings: {
                    controls: true,
                    showCloseIcon: true,
                    download: true,
                    rotate: true
                }
            }
            );
        });
      },2000);
      this.loaddirectors();
      this.loadNews();
      this.ceoMessage();
   }

  ngOnInit(): void {
      // let data = localStorage.getItem('user')
      // if(data){
      //   this.pageUrls = this.urls;

      // }else{
      //   this.pageUrls = this.pageUrls.filter((ele:any)=>{return ele.path != 'services'});
      // }

  }

  loadNews(){
    this.aapi.getCustomerNewsupdateList().subscribe((res) => {
      console.log(res)

      if (res.status) {
        this.news = res.response;
        console.log(this.news,"news")
        
      } 
    })
  }

  census(){
    this.router.navigateByUrl('user-dashboard/census');
  }
  cityMap(){
    this.router.navigateByUrl('user-dashboard/city-map');
  }
  newsUpdates(){
    this.router.navigateByUrl('user-dashboard/news-updates');
  }
  onlineServices(){
    this.router.navigateByUrl('user-dashboard/services/home');
  }
  onlineservices(){
    this.router.navigateByUrl('user-dashboard/services/home');
  }


  
  // urls:any = [
  //   { title:"Census",path:"census" },
  //   { title:"City Map", path:"city-map"},
  //   { title:"News Updates", path:"news-updates"},
  //   { title:"Master Plan", path:"master-plan"},
  //   { title:"Services", path:"services"}

  // ];

  pageUrls:any = [
    { title:"Contact Us",path:"/user-dashboard/contact-us", isService:true },
    { title:"Census",path:"/user-dashboard/census", isService:false },
    { title:"City Map", path:"/user-dashboard/city-map", isService:false},
    { title:"News Updates", path:"/user-dashboard/news-updates", isService:false},
    { title:"Master Plan", path:"/user-dashboard/master-plan", isService:false},
    { title:"Tourism",path:"/user-dashboard/tourism", isService:false },
    { title:"City Profile",path:"/user-dashboard/city-profile", isService:false },
    { title:"Events",path:"/user-dashboard/show-events", isService:false },
    { title:"Gallery",path:"/user-dashboard/gallery", isService:false },
    { title:"Feedback",path:"/user-dashboard/feedback", isService:false },
    { title:"Contact Form",path:"/user-dashboard/contact-form", isService:false },
    { title:"Social Media",path:"/user-dashboard/social-media", isService:false },
    { title:"About PBSPL",path:"/user-dashboard/about-pbspl", isService:false },
    { title:"Corporation",path:"/user-dashboard/corporation", isService:false },
    { title:"Message From Ceo",path:"/user-dashboard/message-from-ceo", isService:false },
    { title:"Directors",path:"/user-dashboard/directors", isService:false },
    { title:"Shareholder Pattern",path:"/user-dashboard/shareholders-pattern", isService:false },
    { title:"Key Personnel",path:"/user-dashboard/key-personnel", isService:false },
    { title:"FaQ",path:"/user-dashboard/faq", isService:false },
    { title:"Investments",path:"/user-dashboard/investments", isService:false },
    { title:"Careers",path:"/user-dashboard/careers", isService:false },
    { title:"Trainings",path:"/user-dashboard/training", isService:false },
    { title:"Tenders",path:"/user-dashboard/show-tenders", isService:false },
    { title:"Empanelment",path:"/user-dashboard/empanelment", isService:false },


    { title:"Services", path:"/services", isService:true},
    { title:"Property tax", path:"/services/property-tax", isService:true},
    { title:"Water and Conservancy", path:"/services/water-and-conservancy", isService:true},
    { title:"Commercial Water", path:"/services/commercial-water", isService:true},
    { title:"Shop rent", path:"/services/shop-rent", isService:true},
    { title:"Master Information", path:"/services/master-information", isService:true},
    { title:"Property Assessment", path:"/services/assessment", isService:true},
    { title:"Andaman Toursim", path:"https://www.andamantourism.gov.in/" },
    { title:"Andaman NIC", path:"https://andaman.nic.in//" },
    { title:"Government Of India", path:"https://www.india.gov.in//" },

    { title:"e-District Portal", path:"https://edistrict.andaman.gov.in/Home/Index" },
    { title:"List of e-Services", path:"https://www.andaman.gov.in/applyservices" },
    { title:"STARS e-Ticketing", path:"https://dss.andaman.gov.in/ShipETicketingWeb/Login.jsp" },
    { title:"ANTS(Bus Ticket Booking)", path:"https://ants.andaman.gov.in/" },
    { title:"Water Tap Connection", path:"http://andssw1.and.nic.in/apwdosp/" },
    { title:"Road Tax Payment", path:"https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml?statecd=Mzc2MzM2MzAzNjY0MzIzODM3NjIzNjY0MzY2MjM3NDE0ZQ==" },
    { title:"NDHM", path:"https://ndhm.gov.in/b" },
    { title:"NGDRS", path:"https://onlineregistrationani.gov.in/" },


  ];

  searchQuery: string = '';
  filteredList:any = [];
 
  filterList() {
    console.log(this.searchQuery,"Search Input");
    this.filteredList = this.pageUrls.filter((item:any) => {
      return item.title.toLowerCase().includes(this.searchQuery.toLowerCase());
    });
  }

  clearData(){
    console.log("Empty List");
    if(this.searchQuery == ''){
      this.filteredList = [];
    }
  }

  navigateToPage(path:string){
      console.log(path,"Selected Path");
      this.navigateUrl = '';
      if(path.startsWith('/service')){
          let data = localStorage.getItem('user')
          if(data){
            this.router.navigateByUrl(path);
          }else{
            this.navigateUrl = path;
            let element = document.getElementById("loginButtonHome") as HTMLElement;
            element.click();
          }
      }else if(path.startsWith('http')) {
          window.open(path, "_blank");
      }else{
          this.router.navigateByUrl(path);
      }      
  }

  loginforServices(){
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
    let data = localStorage.getItem('user')
      if(data){
        return true;
      }else{
               
        return false;
      }
    
  }

  navigateToServices(){
    this.router.navigateByUrl('user-dashboard/services');
  }

  openLoginModal(data:any){
    this.navigateUrl = data;
    let element = document.getElementById("loginButtonHome") as HTMLElement;
    element.click();

  }

  navigate(data:any){
    this.router.navigateByUrl(data);
  }

  login(formData:any){
    this.loader.toggleLoading(true);
    // this.isLoginOpen = true;
    let details = formData.value;

    this.submitted = true;
    if((details.mobile == '')||(details.password == '') ) return;
    console.log(formData.value ,"checkk login");
    this.api.authenticateCitizen(formData.value).subscribe((res)=>{
      console.log(res,"----login")
      this.loader.toggleLoading(false);
      this.submitted = false;      
      if(res.status){
        localStorage["user"] = JSON.stringify(res);
        localStorage["userId"] = res.userId;
        this.submitted = false;
        this.loginForm.mobile = '';
        this.loginForm.password = '';

        let element = document.getElementById("modalCloseButtonHome") as HTMLElement;
        element.click();
        this.loader.toggleLoading(true);
        setTimeout(()=>{
          this.router.navigateByUrl(this.navigateUrl);
        },500);
        this.loader.toggleLoading(false);
        console.log("Login Success","Successfully loggedin!");
      }else {
      //  this.notifyService.showError("Login Failed",res.message);
        this.submitted=true;
        console.log("LOGIN FAILED");
      }   
   
    },err=>{
      this.errTxt = JSON.stringify(err);
    });
  }

  gallery(){
    this.router.navigateByUrl('user-dashboard/gallery');
  }
  tourism(){
    this.router.navigateByUrl('user-dashboard/tourism');
  }
  feedback(){
    this.router.navigateByUrl('user-dashboard/feed-back');
  }

  cardOnlineServices:any=[
    {
      id:1,
      src:"assets/img/OnlineServices_images/pay tax1.svg",
      title:"Property Tax",
      navigate:"/user-dashboard/property-tax"
    },
    {
      id:2, 
      src:"assets/img/OnlineServices_images/Water And Consrvency1.svg",
      title:"Water & Conservancy",
      navigate:"/user-dashboard/water-and-conservancy"
    },
    {
      id:3,
      src:"assets/img/OnlineServices_images/Commercial Water1.svg",
      title:"Commercial Water",
      navigate:"/user-dashboard/commercial-water"
    },
    {
      id:4,
      src:"assets/img/OnlineServices_images/Shop Rent1.svg",
      title:"Shop Rent",
      navigate:"/user-dashboard/shop-rent"
    },
    {
      id:5,
      src:"assets/img/OnlineServices_images/Revenue Information1.svg",
      title:"Revenue Information",
      navigate:"/user-dashboard/master-information"
    },
    {
      id:6,
      src:"assets/img/OnlineServices_images/Property Assessment1.svg",
      title:"Property Assessment",
      navigate:"/user-dashboard/assessment"
    },
    
  ];


// ***Vision & Mission
vission:any;
openMision(data:any){
  console.log(data,"id check");
 this.vission=data;
console.log(this.vission,"aaaaaaaaaaaaaa")
 console.log("myModal")
 $("#myModal").modal("show")
}
closeModal(){
 $("#myModal").modal("hide")
}

missionAndVission: any = [
  {
    id: 1,
    title: "Economic Sustainability",
    description: "Economic sustainability is emerging as an area of concern for the island as a whole and the capital city of Port Blair in particular. As per the State Development Report for A & N Islands, economic growth is observed only in the tertiary sector of the economy. In this scenario, there is heavy reliance on the tourism and to some extent fisheries sectors as a means of economic development. Port Blair is the hub (first landing point) for tourists and it is the gateway for the exploration of other islands. As per the Port Blair Master Plan, the foreshore services that connect Port Blair to nearby islands require up-gradation and it therefore recommends high-quality intensive tourism development within a small geographical area.",
    goal:"Goals:",
    goal1: "Goal 1:  To double the tourist inflow in the next five years through the provision of hard and soft tourist-centric infrastructure, Digital Marketing (Social Media), and leverage tourism growth with new livelihood avenues for the citizens.",
    goal2: " Goal2:To develop skills of the citizens for improving employability in the services sector",
    achievementPlan:"Achievement Plan:",
    achievementPlanA: " a)  Rekindle the tourist's interest in the historical legacy of the city and project its role in the freedom struggle through the use of modern technology like digital murals and audio-video displays.",
    achievementPlanB:"b)  Utilize the vast expanse of greenery and shoreline to provide activity-oriented destinations along with contemporary IT-integrated conveniences for a hassle-free holiday.",
    achievementPlanC:"c)  Utilize the school and college infrastructure to offer skill development courses in the evenings and during vacation periods."
  },

  {
    id: 2,
    title: "Livability",
    description: "Port Blair, in general, exhibits good livability indices like mixed development, extensive green cover, pollution-free environment, good education, safety and security of all citizens, etc. However, there are certain areas, which need interventions to further improve the livability index of the city. The chief area of concern is the congestion in core areas of the city due to vehicular traffic and roadside parking along narrow road corridors. The problem is further compounded due to the vehicles of the floating population. Open spaces are also not adequate as brought out by the citizen survey.",
    goal:"Goals:",
    goal1: "Goal 1:To improve mobility by increasing the modal share of public transport and encouraging NMT in congested areas of the city",
    goal2: "Goal2:To reduce roadside parking to prevent choking of the narrow lanes in the core area of the city",
    goal3: "Goal3:To improve the availability of open spaces and parks",
    achievementPlan: "Achievement Plan: ",
    achievementPlanA:"a) Wean the citizens towards public transport by providing efficient bus service with smart amenities.",
    achievementPlanB:"b)  Encourage pedestrianization by declaring congested corridors as vehicle-free zones.",
    achievementPlanC:" c) Provide adequate parking space for the vehicles.",
    achievementPlanD: "d)Provide parks / open spaces within walkable distance in residential areas of the city ",
    achievementPlanE:" e) Redevelop the ULB-owned markets and bus terminals with higher) Redevelop the ULB-owned markets and bus terminals with higher FAR to create open spaces",
    metrics: "Metrices: Increase of modal share of public transport from 30% to 50%, reduced use of personal vehicles, improved last mile connectivity, park / open space within 500 m in residential areas, creation of 25% open area in redeveloped markets and bus terminal. "
  },

  {
    id: 3,
    title: "Environmental Conservation",
    description: "The A & N islands have a pristine ecology, which needs to be preserved by adopting policies and regulations to conserve it. The citizens of Port Blair are environment conscious and are willing to adopt additional measures for preventing pollution of the seashore.",
    goal:"Goals:",
    goal1: "Goal 1:  To protect the marine coastline through 100% treatment of all types of waste.",
    goal2: "Goal2:To reduce carbon footprint by switching to green energy sources",
    goal3: "Goal3:To conserve water resources and power.",
    achievementPlan: " Achievement Plan:",
    achievementPlanA:" Set up septage, sullage, and solid waste treatment systems.",
    achievementPlanB: "b)Switch to CNG / LNG power plant for 50% of the power requirement and to solar power for the remaining 50%.",
    achievementPlanC: "c)  Implement rainwater harvesting and encourage the use of recycled wastewater.",
    achievementPlanD:"d)  Conserve power by promoting energy-efficient devices",
    metrics: "Metrices: 100% treatment of septage, sullage, and solid waste, 50% of power demand met from solar plants, 25% of water demand to be met through harvested rainwater and recycled water, and 10% reduction in power demand through the use of LED lamps."
  },

  {
    id: 4,
    title: "Efficient Urban Services",
    description: "The per capita water supply in Port Blair is 90 lpcd, which needs to be improved to 135 lpcd as per CPHEEO norms. Since there is no scope for augmenting the raw water in the immediate future, smart options need to be adopted to elastically stretch the present supplies to the benchmark level. Power quality also needs to be improved and unscheduled outages reduced to a bare minimum. The use of smart technologies can improve efficiency.",
     goal:"Goals:",
    goal1: "Goal 1:24 x 7 water supply meeting the quality standards as per the CPHEEO manual",
    goal2: "Goal2:Ensure uninterrupted power supply through efficient load management.",
    goal3: "Goal3:Introduce smartness in the water and energy sectors to improve efficiency",
    metrics: "Metrices: NRW less than 15%, Use of harvested rainwater and recycled wastewater to attain the benchmark of 135 lpcd. 24 hours uninterrupted power supply, increased revenue through accurate billing of water and energy usage with smart meters.",

  },

  {
    id: 5,
    title: "Social Development and Security",
    description: "The city has good education and adequate health care facilities. Except for a few slum pockets, most of the social indicators can be rated satisfactory to good. Of late, a slight deterioration in public safety is reported by the citizens. The area of biggest concern is the vulnerability of the city to natural calamities. ",
    goal:"Goals:",
    goal1: "Goal 1:To promote inclusive development by bringing slum dwellers into the city's mainstream",
    goal2: "Goal2:  To protect the property and life of the citizens in the event of natural disasters",
    achievementPlan: "Achievement Plan:",
    achievementPlanA: "a) Slum development and provision of basic physical and social infrastructure.",
    achievementPlanB:" b) Secure lodging and boarding facilities for single working women.",
    achievementPlanC:"c) Enhance safety on roads and in public places by installing CCTV cameras as deterrence.",
    achievementPlanD:"d)Make the city resilient against landslides and train the citizens in disaster mitigation.",
    achievementPlanE:"e)  Make alternate arrangements for drinking water in case of damage to the major raw water source",
    metrics: "Damage protection due to routine landslides, better compliance of traffic rules and civil behavior in public places, reduced crime rate, inclusive development.",

  },

  {
    id: 6,
    title: "Cyber Connectivity",
    description: "Internet connectivity is a major hindrance in the economic, administrative, and social development of the city. Presently, 1 GBPS bandwidth is available for the islands through satellite, which is grossly inadequate to meet the demand. The laying of the submarine cable is likely to complete in 2019. Meanwhile, there is a need to adopt a proactive approach and devise innovative solutions to overcome this deficiency in the interim period.",
    goal:"Goals:",
    goal1: "Goal 1:Improve digital connectivity to strengthen e-governance and deliver various IT-enabled services to the citizens and tourists.",
    achievementPlan: "Achievement Plan:",
    achievementPlanA:" a)  Digital Address System for ease of city navigation and comprehensive municipal record .",
    achievementPlanB:"b)  Metropolitan area network to overcome the Internet bandwidth inadequacy.",
    metrics: "Metrices:  Easy access to the web resources of all Government Departments, online availability of citizen services, city navigation features"
  }
]


  welcomeSlide(){
    if ($.fn.owlCarousel) {
      var welcomeSlider = $('.welcome-slides');
      welcomeSlider.owlCarousel({
          items: 1,
          loop: true,
          autoplay: true,
          smartSpeed: 1000,
          nav: true
      })

      welcomeSlider.on('translate.owl.carousel', function (el:any) {
          var layer = $("[data-animation]");
          layer.each(function () {
              var anim_name = $(el).data('animation');
              $(el).removeClass('animated ' + anim_name).css('opacity', '0');
          });
      });

      $("[data-delay]").each(function (el:any) {
          var anim_del = $(el).data('delay');
          $(el).css('animation-delay', anim_del);
      });

      $("[data-duration]").each(function (el:any) {
          var anim_dur = $(el).data('duration');
          $(el).css('animation-duration', anim_dur);
      });

      welcomeSlider.on('translated.owl.carousel', function (el:any) {
          var layer = welcomeSlider.find('.owl-item.active').find("[data-animation]");
          layer.each(function () {
              var anim_name = $(el).data('animation');
              $(el).addClass('animated ' + anim_name).css('opacity', '1');
          });
      });

      function welcomeSlide() {
          $('.owl-item').removeClass('prev next');
          var currentSlide = $('.welcome-slides .owl-item.active');
          currentSlide.next('.owl-item').addClass('next');
          currentSlide.prev('.owl-item').addClass('prev');
          var nextSlideImg = $('.owl-item.next').find('.single-welcome-slide').attr('data-img-url');
          var prevSlideImg = $('.owl-item.prev').find('.single-welcome-slide').attr('data-img-url');
          $('.owl-nav .owl-prev').css({
              background: 'url(' + prevSlideImg + ')'
          });
          $('.owl-nav .owl-next').css({
              background: 'url(' + nextSlideImg + ')'
          });
      }

      welcomeSlide();

      welcomeSlider.on('translated.owl.carousel', function () {
          welcomeSlide();
      });
  }
    // *************************************
    // :: 6.0 Testimonial Slides Active Code
    // *************************************
    if ($.fn.owlCarousel) {
      var testiThumbSlide = $('.testimonial-thumbnail');
      console.log(testiThumbSlide[0])
      testiThumbSlide.owlCarousel({
          items: 1,
          margin: 0,
          loop: true,
          autoplay: true,
          smartSpeed: 500
      });
  }
  if ($.fn.owlCarousel) {
      var testiSlides = $('.testimonial-slides');
      testiSlides.owlCarousel({
          items: 1,
          margin: 0,
          loop: true,
          autoplay: true,
          smartSpeed: 1000
      });
  }

  // *******************************
  // :: 7.0 Rooms Slides Active Code
  // *******************************
  if ($.fn.owlCarousel) {
      var roomSlides = $('.rooms-slides');
      roomSlides.owlCarousel({
          items: 1,
          margin: 0,
          loop: true,
          autoplay: true,
          smartSpeed: 1500,
          nav: true,
          navText: [('<i class="fal fa-long-arrow-left" aria-hidden="true"></i> Previous'), 
                    ('Next <i class="fal fa-long-arrow-right" aria-hidden="true"></i>')]
      });

      roomSlides.on('translate.owl.carousel', function () {
          var layer = $("[data-animation]");
          layer.each(function (el:any) {
              var anim_name = $(el).data('animation');
              $(el).removeClass('animated ' + anim_name).css('opacity', '0');
          });
      });

      $("[data-delay]").each(function (el:any) {
          var anim_del = $(el).data('delay');
          $(el).css('animation-delay', anim_del);
      });

      $("[data-duration]").each(function (el:any) {
          var anim_dur = $(el).data('duration');
          $(el).css('animation-duration', anim_dur);
      });

      roomSlides.on('translated.owl.carousel', function () {
          var layer = roomSlides.find('.owl-item.active').find("[data-animation]");
          layer.each(function (el:any) {
              var anim_name = $(el).data('animation');
              $(el).addClass('animated ' + anim_name).css('opacity', '1');
          });
      });
      
  }

  if ($.fn.owlCarousel) {
    var projectSlide = $('.projects-slides');
    projectSlide.owlCarousel({
        items: 5,
        margin: 0,
        loop: true,
        autoplay: true,
        smartSpeed: 1500,
        dots: true,
        responsive: {
            0: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            },
            1500: {
                items: 4
            }
        }
    });
}

  }

  
  // SOCIAL MEDIA LINKS
  faceBookPage(){
    console.log("@@@")
    let url = this.api.facebook;
    window.open(url,"_blank");
  }

  twitterPage(){
    let url = this.api.xtwitter;
    window.open(url,"_blank");
  }

  // kooPdfPage(){
  //   let url = this.api.twitter;
  //   window.open(url,"_blank");
  // }

  kooappPage(){
    let url = this.api.kooapp;
    window.open(url,"_blank");
  }

  linkedinPage(){
    let url = this.api.linkedin;
    window.open(url,"_blank");
  }

  rowData: any;
  chairman: any = [];
  boardofdirectors: any = [];
  ceo: any = [];
  loaddirectors(){
    this.aapi.getActiveBoardofDirectorsList().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        console.log(this.rowData,"newscreation")
        this.rowData.forEach((ele:any) => {
          if(ele.role == "CEO"){
             this.ceo.push(ele);
             console.log(ele,"ceo********************");
          }
          else if(ele.role == "Board Of Directors")
          {
            this.boardofdirectors.push(ele);
            console.log(ele,"bod********************");
          }

          else if(ele.role == "Chairman")
          {
            this.chairman.push(ele);
            console.log(ele,"chairman********************");
          }
        });
      }
      })


}
lastMessage:any;
ceoMessage(){
  this.aapi.getCeoMessage().subscribe((res: any) => {
    this.lastMessage = res.response[res.response.length - 1];
    console.log( this.lastMessage,"---------checking----------------");
  
  });
}

ready() {
  $('.welcome-slides').owlCarousel({
    // Owl Carousel options and configurations
  });
  
  // Handle previous button click
  $('.carousel-prev').click(function() {
    $('.welcome-slides').trigger('prev.owl.carousel');
  });
  
  // Handle next button click
  $('.carousel-next').click(function() {
    $('.welcome-slides').trigger('next.owl.carousel');
  });
};

images: string[] = [
  'assets/images/carouselimages/centralized.jpg',
  'assets/images/carouselimages/discover.jpg',
  'assets/images/carouselimages/echallan.jpg',
  'assets/images/carouselimages/functions.jpg',
  'assets/images/carouselimages/governance.jpg',
  'assets/images/carouselimages/messageboard.jpg',
  'assets/images/carouselimages/optical.jpg',
  'assets/images/carouselimages/realtime1.jpg',
  'assets/images/carouselimages/Safety.jpg',
  'assets/images/carouselimages/smart_transport.jpg',
];

currentSlideIndex: number = 0;

  showPreviousSlide() {
    this.currentSlideIndex = (this.currentSlideIndex === 0) ? this.images.length - 1 : this.currentSlideIndex - 1;
  }

  showNextSlide() {
    this.currentSlideIndex = (this.currentSlideIndex === this.images.length - 1) ? 0 : this.currentSlideIndex + 1;
  }


}
