import { Component } from '@angular/core';
import { GetLanguageDataService } from './get-language-data.service';
import { NavigationEnd, Router } from '@angular/router';
import { AdminApiService } from './admin-api.service';
import { LoadingService } from './loading.service';
import { distinctUntilChanged, tap } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { Spinkit } from 'ng-http-loader';
import { HttpClient } from '@angular/common/http';
import { SpinnerService } from './spinner.service';

declare var jQuery:any;
declare var window:any;
declare var lgZoom:any, lgThumbnail:any, welcomeSlide:any, $:any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
    public spinkit = Spinkit;
    languageData:any;
   private routerEventsSubscription!: Subscription;
   ipAddress:any;
  constructor(private languageDataService:GetLanguageDataService,private router: Router,
              private aapi:AdminApiService,public loader:LoadingService,public spinner:SpinnerService,
              private http:HttpClient,
    ){

        console.log("Default Language Selection");
        let lng = localStorage.getItem('language');
        if(!lng){
          localStorage['language'] = "english";
        }
        setTimeout(()=>{
          console.log("Language Service initiated ");
          this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
            this.languageData = res;
          });
          this.languageDataService.changeSelectedLanguageData();
        },400);  
  
      // METHOD FOR IP ADDREAA------
        setTimeout(()=>{
          // welcomeSlide();
        this.http.get("http://api.ipify.org/?format=json").subscribe((res:any)=>{
        this.ipAddress = res.ip;
        console.log(this.ipAddress,"IPADDRESS__________________");
        let obj={id:'',remote_ip:this.ipAddress};
        this.aapi.saveIpAddress(obj).subscribe((res) => {
              console.log(res,"SAVE RESPONSE IPADDRESS");
              if(res.status){
                localStorage['visitors'] = res.response;
              }
        });
    });
  },100);

    setTimeout(()=>{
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

   
  
  }

  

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




  showAdminDashBoard:any;
  showUserDashBoard:any;
  showLoginDashBoard:any;



  ngOnInit() {    

    this.router.events.subscribe((event) => {
        if (!(event instanceof NavigationEnd)) {
            return;
        }
        window.scrollTo(0, 0)
    });
    // this.routerEventsSubscription = this.router.events.pipe(
    //   tap((val) => console.log(val, 'emitted')),
    //   distinctUntilChanged(),
    //   tap((val) => console.log(val, 'received'))
    // ).subscribe((val) => {
    //   if (val instanceof NavigationEnd) {
    //     console.log(this.router.url, "@@ ## @@ Router Value");

    //     if (this.router.url.startsWith('/user-dashboard/home')) {
    //           console.log(this.router.url, "@@ ## @@ Router Value");
    //           // location.reload();
    //       }        
    //   }
    // });

  }

  ngOnDestroy() {
    if (this.routerEventsSubscription) {
      this.routerEventsSubscription.unsubscribe();
    }
  }

  submitted = false;
  login(formData:any){
    let details = formData.value;
    console.log(formData.value ,"checkk login");

    this.submitted = true;
    if((details.username == '')||(details.password == '') ) return;
    console.log(formData.value ,"checkk login");
    this.aapi.authenticate(formData.value).subscribe((res)=>{
      console.log(res,"----login")
      this.submitted = false;      
      if(res.token){

        let element = document.getElementById("adminLoginModalClose") as HTMLElement;
        element.click();


        localStorage["user"] = JSON.stringify(res);
        localStorage["userId"] = res.userId;
        localStorage["userRole"]= res.userRole;
        localStorage["name"] = res.name;

        this.submitted = false;

        setTimeout(()=>{
            this.router.navigateByUrl('/admin');
            this.showAdminDashBoard = true;
            this.showUserDashBoard = false;
        },800);

        console.log("Login Success","Successfully loggedin!");

      }else {
      //  this.notifyService.showError("Login Failed",res.message);
        this.submitted=true;
        console.log("LOGIN FAILED");
      }   
      });
  }

}
