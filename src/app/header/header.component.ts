import { Component, HostListener, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from '../api.service';
import { LoadingService } from '../loading.service';
import Swal from 'sweetalert2'
import { GetLanguageDataService } from '../get-language-data.service';
import { SpinnerService } from '../spinner.service';
import { AdminApiService } from '../admin-api.service';
import { HttpClient } from '@angular/common/http';

var $:any;
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @ViewChild('googleTranslate', { static: true }) googleTranslate!: ElementRef;
  
  isProfileButtonHidden: boolean = true;
  isLoginButtonHidden:boolean = true;
  userProfile:any;
  user:any;
  userId:any;
  loginButton:any;
  submitted = false;
  showForgotPasswordMessage = false;
  errTxt = '';
  navigateUrl='';
  loginForm:any = {
    mobile:'',
    password:''
  }
  isLoginOpen:boolean=false;
  languageData:any;
  
  // Sticky header variables
  isSticky = false;
  originalHeaderHeight = 252; // 28px + 180px + 44px

  // FIXED: Add resize listener to handle viewport changes
  private resizeListener: any;

  // Mobile dropdown states
  mobileDropdownStates: any = {};

  constructor(
    private router:Router,
    private api:ApiService,
    public loader:LoadingService,
    private languageDataService:GetLanguageDataService, 
    private spinner:SpinnerService,
    private aapi:AdminApiService,
    private http: HttpClient
  ) { 
    this.userProfile = localStorage.getItem('user');
    this.userProfile = JSON.parse(this.userProfile);    
    console.log(this.userProfile,"----USER PROFILE");
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
    this.getLinksByLinkType();
    this.getLinksByLinkTypeMobileApp();
    this.initializeMobileDropdownStates();
  }

  visitorsCount:any;
  ngOnInit(): void {
    this.aapi.getVisitorsCount().subscribe((res)=>{
      if(res.status){
        this.visitorsCount = res.response;
        localStorage['visitors'] = res.response;
      }
    });
    
    // Initialize sticky header functionality
    this.initStickyHeader();
    
    // FIXED: Add resize event listener to handle viewport changes
    this.resizeListener = this.onWindowResize.bind(this);
    window.addEventListener('resize', this.resizeListener);

    this.initializeGoogleTranslate();
  }

  // Initialize mobile dropdown states
  initializeMobileDropdownStates() {
    this.mobileDropdownStates = {
      pbspl: false,
      onlineServices: false,
      explore: false,
      opportunities: false,
      importantLinks: false,
      liveTracking: false,
      contact: false,
      disasterManagement: false
    };
  }

  // Toggle mobile dropdown
 toggleMobileDropdown(section: string) {
  // Close all other sections first (optional - remove if you want multiple sections open)
  Object.keys(this.mobileDropdownStates).forEach(key => {
    if (key !== section) {
      this.mobileDropdownStates[key] = false;
    }
  });
  
  // Toggle the current section
  this.mobileDropdownStates[section] = !this.mobileDropdownStates[section];
}

  ngOnDestroy(): void {
    // FIXED: Remove resize event listener when component is destroyed
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  // FIXED: Handle window resize to reset mobile menu state
  onWindowResize() {
    const isMobileView = window.innerWidth < 768;
    const isDesktopView = window.innerWidth >= 768;
    
    if (isDesktopView && this.isCardOpen) {
      // If switching to desktop view with mobile menu open, close it
      this.closeMobileMenu();
    }
    
    // Reset any Bootstrap collapse states that might persist
    this.resetDropdownStates();
  }

  // FIXED: Close mobile menu and reset states
  closeMobileMenu() {
    this.isCardOpen = false;
    this.resetDropdownStates();
    this.initializeMobileDropdownStates();
  }

  // FIXED: Reset all dropdown and collapse states
  resetDropdownStates() {
    // Close all Bootstrap dropdowns
    const dropdowns = document.querySelectorAll('.dropdown-menu.show');
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('show');
    });
    
    // Remove show class from dropdown toggles
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]');
    dropdownToggles.forEach(toggle => {
      toggle.setAttribute('aria-expanded', 'false');
    });
    
    // Reset navbar collapse
    const navbarCollapse = document.getElementById('navbarSupportedContent');
    if (navbarCollapse && window.innerWidth >= 768) {
      navbarCollapse.classList.add('show');
    }
  }

  // Sticky header functionality
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkStickyHeader();
  }

  initStickyHeader() {
    this.checkStickyHeader();
  }

  checkStickyHeader() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    
    if (scrollPosition > 100) { // Adjust this value based on when you want the logo section to hide
      this.isSticky = true;
      this.updateMainContentMargin(true);
    } else {
      this.isSticky = false;
      this.updateMainContentMargin(false);
    }
  }

  updateMainContentMargin(isSticky: boolean) {
    const mainContent = document.querySelector('#zoom') as HTMLElement;
    if (mainContent) {
      if (isSticky) {
        mainContent.style.paddingTop = '72px'; // Only top nav + main nav visible
        mainContent.classList.add('sticky-header-active');
      } else {
        mainContent.style.paddingTop = '247px'; // Full header visible
        mainContent.classList.remove('sticky-header-active');
      }
    }
  }

  checkUserLoginforProfile(){
    this.user = (localStorage.getItem('user'));
    this.userId = (localStorage.getItem('userId'));
    if((this.user != null)&&(this.user != "")){
      return false;
    }else{
      return true;
    }
  }

  checklogin(){
    let data = localStorage.getItem('user')
      if(data){
        let user = JSON.parse(data);
        this.loginButton = "Logout"
        return {val:true,dat:"Logout"};
      }else{
        this.loginButton = "Login";
        return {val:false,dat:"Login"};
      }
  }

  loginforServices(){
    let data = localStorage.getItem('user')
      if(data){
        return true;
      }else{
        return false;
      }
  }

  navigateToServices(){
    this.router.navigateByUrl('services');
  }

  logOut(){
    Swal.fire({
      title: 'Are you sure! to Log out',
      icon: 'question',
      showCancelButton: true, 
      cancelButtonText: 'Cancel',       
      confirmButtonText: 'OK',
      confirmButtonColor: '#1abc9c',
    }).then((result) => {
      if (result.value) {
        window.localStorage.removeItem('user');
        window.localStorage.removeItem('userId');
        this.router.navigateByUrl("user-dashboard/home");
        this.closeMobileMenu();
      }
    });
  }

  navigateToLoginPage(data:String){
    this.router.navigateByUrl('login');
    let navigationExtras: NavigationExtras = {
      queryParams: {
        special: JSON.stringify(data)
      }
    };
    this.router.navigate(['login'], navigationExtras);
    console.log(navigationExtras,"------item");
  }

   openLoginModal(data:any){
    this.navigateUrl = data;
    let element = document.getElementById("loginButton") as HTMLElement;
    element.click();

  }

  login(formData:any){
    let details = formData.value;

    this.submitted = true;
    if (details.mobile === '' || details.password === '') {
      return;
    }
    
    console.log(formData.value ,"checkk login");
    this.spinner.show();

    this.api.authenticateCitizen(formData.value).subscribe((res)=>{
      console.log(res,"----login")
      setTimeout(() => {
        this.spinner.hide();
        this.submitted = false;      
      if(res.status){
        localStorage["user"] = JSON.stringify(res);
        localStorage["userId"] = res.userId;
        this.submitted = false;
        this.loginForm.mobile = '';
        this.loginForm.password = '';

        let element = document.getElementById("modalCloseButton") as HTMLElement;
        element.click();

        setTimeout(()=>{
          this.router.navigateByUrl(this.navigateUrl);
        },500);
        console.log("Login Success","Successfully loggedin!");
      }else {
        this.submitted=true;
        console.log("LOGIN FAILED");
      }  
    },400);   
    },err=>{
      this.errTxt = JSON.stringify(err);
    });
  }

  // Navigation Methods
  contactUs(){
    this.router.navigateByUrl('user-dashboard/contact-us');
    this.closeMobileMenu();
  }

  census(){
    this.router.navigateByUrl('user-dashboard/census');
    this.closeMobileMenu();
  }

  cityMap(){
    this.router.navigateByUrl('user-dashboard/city-map');
    this.closeMobileMenu();
  }

  importantLinks(){
    this.router.navigateByUrl('user-dashboard/important-links');
    this.closeMobileMenu();
  }

  newsUpdates(){
    this.router.navigateByUrl('user-dashboard/news-updates');
    this.closeMobileMenu();
  }

  masterPlan(){
    this.router.navigateByUrl('user-dashboard/master-plan');
    this.closeMobileMenu();
  }

  tourismPage(){
    this.router.navigateByUrl('user-dashboard/tourism');
    this.closeMobileMenu();
  }

  cityProfile(){
    this.router.navigateByUrl('user-dashboard/city-profile');
    this.closeMobileMenu();
  }

  events(){
    this.router.navigateByUrl('user-dashboard/show-events');
    this.closeMobileMenu();
  }

  galleryPage(){
    this.router.navigateByUrl('user-dashboard/gallery');
    this.closeMobileMenu();
  }

  homePage(){
    this.router.navigateByUrl('user-dashboard/home');
    this.closeMobileMenu();
  }

  siteMap(){
    this.router.navigateByUrl('user-dashboard/site-map');
    this.closeMobileMenu();
  }

  notifications(){
    this.router.navigateByUrl('user-dashboard/show-notifications');
    this.closeMobileMenu();
  }

  faceBookPage(){
    let url = this.api.facebook;
    window.open(url,"_blank");
  }

  instagramPage(){
    let url = this.api.instagram;
    window.open(url,"_blank");
  }

  pintrestPage(){
    let url = this.api.pintrest;
    window.open(url,"_blank");
  }

  snapchatPage(){
    let url = this.api.snapchat;
    window.open(url,"_blank");
  }

  xtwitterPage(){
    let url = this.api.xtwitter;
    window.open(url,"_blank");
  }

  checklanguage(){
    let data = localStorage.getItem('language')
      if(data == 'hindi'){       
        return {val:"english",dat:"English"};
      }else{
        return {val:'hindi',dat:"हिंदी"};
      }
  }

  languageChange(lng:any) {
    console.log(lng,"--@ language to select");
    localStorage["language"] = lng;
    this.languageDataService.changeSelectedLanguageData();
  }

  screenReader(){
    this.router.navigateByUrl('screen-reader');
    this.closeMobileMenu();
  }

  zoomLevel = 100;
  zoomIn() {
    this.zoomLevel += 10;
    const element = document.getElementById('zoom') as HTMLElement;
    element.style.setProperty('zoom', this.zoomLevel+'%');
    console.log("zoom");
  }
  
  zoomOut() {
    this.zoomLevel -= 10;
    const element = document.getElementById('zoom') as HTMLElement;
    element.style.setProperty('zoom', this.zoomLevel+'%');
  }
  
  resetZoom() {
    this.zoomLevel = 100;
    const element = document.getElementById('zoom') as HTMLElement;
    element.style.setProperty('zoom', this.zoomLevel+'%');
  }

  feedback(){
    this.router.navigateByUrl('user-dashboard/feedback');
    this.closeMobileMenu();
  }

  contactform(){
    this.router.navigateByUrl('user-dashboard/contact-form');
    this.closeMobileMenu();
  }

  socialmedia(){
    this.router.navigateByUrl('user-dashboard/social-media');
    this.closeMobileMenu();
  }

  aboutPbspl(){
    this.router.navigateByUrl('user-dashboard/about-pbspl');
    this.closeMobileMenu();
  }

  corporation(){
    this.router.navigateByUrl('user-dashboard/corporation');
    this.closeMobileMenu();
  }

  msgFromCeo(){
    this.router.navigateByUrl('user-dashboard/message-from-ceo');
    this.closeMobileMenu();
  }

  bOD(){
    this.router.navigateByUrl('user-dashboard/directors');
    this.closeMobileMenu();
  }

  shareHolders(){
    this.router.navigateByUrl('user-dashboard/shareholders-pattern');
    this.closeMobileMenu();
  }

  keyPersonnel(){
    this.router.navigateByUrl('user-dashboard/key-personnel');
    this.closeMobileMenu();
  }

  faq(){
    this.router.navigateByUrl('user-dashboard/faq');
    this.closeMobileMenu();
  }

  // OPPORTUNITIES
  investments(){
    this.router.navigateByUrl('user-dashboard/investments');
    this.closeMobileMenu();
  }

  careers(){
    this.router.navigateByUrl('user-dashboard/careers');
    this.closeMobileMenu();
  }

  training(){
    this.router.navigateByUrl('user-dashboard/training');
    this.closeMobileMenu();
  }

  showTenders(){
    this.router.navigateByUrl('user-dashboard/show-tenders');
    this.closeMobileMenu();
  }

  empanelment(){
    this.router.navigateByUrl('user-dashboard/empanelment');
    this.closeMobileMenu();
  }

  propertyTax(){
    this.router.navigateByUrl('user-dashboard/property-tax');
    this.closeMobileMenu();
  }

  waterAndConservancy(){
    this.router.navigateByUrl('user-dashboard/water-and-conservancy');
    this.closeMobileMenu();
  }

  commercialWater(){
    this.router.navigateByUrl('user-dashboard/commercial-water');
    this.closeMobileMenu();
  }

  shopRent(){
    this.router.navigateByUrl('user-dashboard/shop-rent');
    this.closeMobileMenu();
  }

  masterInformation(){
    this.router.navigateByUrl('user-dashboard/master-information');
    this.closeMobileMenu();
  }

  assessment(){
    this.router.navigateByUrl('user-dashboard/assessment');
    this.closeMobileMenu();
  }

  searchshop(){
    this.router.navigateByUrl('user-dashboard/searchshop');
    this.closeMobileMenu();
  }

  isCardOpen = false;
  toggleCard() {
    this.isCardOpen = !this.isCardOpen;
    // FIXED: Reset dropdown states when toggling mobile menu
    if (!this.isCardOpen) {
      this.resetDropdownStates();
      this.initializeMobileDropdownStates();
    }
  }
  
  vissionMission(){
    this.router.navigateByUrl('user-dashboard/mission-vission');
    this.closeMobileMenu();
  }
  
  disasOpen: boolean = false;
  toggleDisasterManagement() {
    this.disasOpen = !this.disasOpen;
    this.mobileDropdownStates.disasterManagement = this.disasOpen;
  }

  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-submenu')) {
      this.disasOpen = false;
      this.mobileDropdownStates.disasterManagement = false;
    }
  }

  linksList:any = [];
  getLinksByLinkType(){
    let linkType = "USER MANUAL";
    this.aapi.getLinksByLinkType(linkType).subscribe((res:any)=>{
      if(res.status){
        this.linksList = res.response;
        console.log(this.linksList,"Links List USER MANUA");
      }
    })
  }

  linksListMobileApp:any = [];
  getLinksByLinkTypeMobileApp(){
    let linkType = "MOBILE APP";
    this.aapi.getLinksByLinkType(linkType).subscribe((res:any)=>{
      if(res.status){
        this.linksListMobileApp = res.response;
        console.log(this.linksListMobileApp,"Links List MOBILE APP");
      }
    })
  }

  initializeGoogleTranslate() {
    // Google Translate initialization code
    setTimeout(() => {
      if (typeof (window as any).google !== 'undefined' && (window as any).google.translate) {
        new (window as any).google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,hi,ta,te',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element1');
      }
    }, 1000);
  }
}