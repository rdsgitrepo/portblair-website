import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { AdminApiService } from '../admin-api.service';
import { GetLanguageDataService } from '../get-language-data.service';
declare var $: any;
@Component({
  selector: 'app-tourism',
  templateUrl:'./tourism.component.html',
  styleUrls: ['./tourism.component.css']
})
export class TourismComponent implements OnInit {
  modeldisplay: any;
  
  languageData:any;

 
  constructor(private spinner:SpinnerService,public aapi:AdminApiService,public languageDataService:GetLanguageDataService
) { 
  this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
    this.languageData = res;
  });
  this.languageDataService.changeSelectedLanguageData();

    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    },400); 
   this.gettouristList()
  }

  ngOnInit() {
    
  }

  tourism:any=[];
   gettouristList() {
    this.aapi.getCustomerTourist().subscribe((res) => {
      if (res.status) {
        this.tourism = res.response;
        this.tourism.forEach((ele:any) =>{
          let arr:any = []
        arr  = ele.photo.split(',');
         console.log(arr,"@@ Array of Photos",arr);
         ele.photoList= arr;
        })
       
        console.log(this.tourism, "touristlist");
      } else if (res.status == 'fail') {
        
      }
    });

  }



 tour:any;
  opentour(id:any){
    console.log(id,"id check");
  let tourid=id;
  this.aapi.gettourist().subscribe((res:any) =>
  {
    if(res.status){
      this.tour =res.response;
      this.tourism.forEach((ele:any) =>{
        if (ele.id ==tourid){
          this.modeldisplay = ele;
        }
      })
    }
  })
  console.log(this.modeldisplay,"this.tourismElement");
  
    console.log("myModal")
    $("#myModal").modal("show")
  
   }
   closeModal(){
    $("#myModal").modal("hide")
   }
   


}
//  tourism:any=[
//   {
//     id:1,
//     src:"assets/images/tour11.jpg",
//     name:"Ross Island",
//     description1:"Ross Island is famous for the ruins of the Penal colony. A Penal colony is basically an exile colony for prisoners where they are kept separately. The prison here came into function primarily to jail a large number of prisoners from the rebellion of 1857. And the same Penal colony later came to be known as Kalapani. It was given this name majorly due to the atrocities which the Britishers inflicted upon the Indian prisoners.There is no reason that you should not be visiting Ross Island. It is actually one of the most lovely and adorable places to travel to. The oozing charm of this place won't disappoint you at all. Here you will also get to experience some of the most abundant and panoramic views of the nearby islands. And this place is not just brimming with fascinating beauty of nature but also with a wide range of animals like peacocks, deers, and many others",
//     description2:"One can visit between March to May where the temperature remains 25°C and 35°C and in monsoon (June and September) the temperature remains 20°C and 30°C. Located in the vicinity of Port Blair, Ross Island is counted as one of the very popular destinations of Andaman and Nicobar Islands. Widely known with the name ‘headquarters of the British Colony’, Ross Island endows the visitors with scenic views of the sea. Here is how you can travel to Ross Island via the following means of public transport. Nearest metropolitan city. BengaluruNearest airbase. Veer Savarkar International AirportNearest railhead. Chennai Railway StationDistance from Bangalore. 1740 Kms"
    
//   },
   
//   {
//     id:2,
//     src:"assets/img/city/2.png",
//     name:"Cellular Jail",
//     description1:"The Cellular Jail, also known as Kālā Pānī (lit.'Black Water'), was a British colonial prison in the Andaman and Nicobar Islands. The prison was used by the colonial government of India for the purpose of exiling criminals and political prisoners. Many notable independence activists, including Diwan Singh Kalepani, Yogendra Shukla, Batukeshwar Dutt, Shadan Chandra Chatterjee, Sohan Singh, Hare Krishna Konar, Shiv Verma, Vinayak Damodar Savarkar, Allama Fazle Haq Khairabadi, Sudhanshu Dasgupta were imprisoned here during the struggle for India's independence.[2] Today, the complex serves as a national memorial monument.",
//     description2:"Sher Ali Afridi, a former officer in the Punjab Mounted Police, was a life convict in the jail who had been imprisoned for murder. He was sentenced to death on 2nd April 1867 and during appeal this was reduced to life imprisonment and he was deported to Andamans to serve his sentence. Richard Bourke, 6th Earl of Mayo, Viceroy of India from 1869, was visiting the Andaman and Nicobar Islands in February 1872 when he was murdered by Alfridi.[15][16] Sher Ali Afridi wanted to kill the Superintendent and the Viceroy as a revenge for his sentence, which he thought was more severe than he deserved.[17] He said that he killed on the instructions of God.[18] He was subsequently hanged."
//   },
//   {
//     id:3,
//     src:"assets/img/city/3.png",
//     name:"Scuba Diving",
//     description1:"Scuba Diving is one of the most popular water sports activities in the world and Andaman Islands aren’t untouched by that. Besides the calm, peaceful beaches and delicious seafood, diving is what attracts a good chunk of visitors to the Isles.The underwater coastal belts surrounding Andamans is home to one of the densest ecosystem of coral reefs and formations.Most of the islands are enclosed by long stretches of reefs, usually several hundred meters wide and separated by the shore with shallow waters and complimented by volcanic lava hills that make the experience unique and hard to find anywhere else.",
//     description2:"The untouched, alive corals house some of the world’s most vibrant fishes and sea-dwellers which pop-out from the blue ocean and present a beautiful scene around the diver.Under the protection of the Andaman Administration, the corals and fish are abundant and often enclose the diver from all directions, which leaves the diver in awe and wonder.Experience one of the finest Scuba Diving experience in India, during your Andaman Visit."
    
//   },
//   {
//     id:4,
//     src:"assets/images/tour7.jpg",
//     name:"Mount Harriet Park",
//     description1:"Mount Manipur, formerly known as Mount Harriet[a], is the third highest peak in the Andaman and Nicobar Islands of India.[1] The mountain houses the Mount Manipur Memorial, which commemorates the Manipuri freedom fighters of the Anglo-Manipur War and the Mount Manipur National Park (Mount Harriet National Park), which is best known for its rich biodiversity in the archipelago.[2][3] On 17th October 2021, Mount Harriet was officially renamed as Mount Manipur by the Union Government of India, as a tribute to the freedom fighters of Manipur. ",
//     description2:"According to Ng. Uttam, the director of the Department of Art and Culture of the Government of Manipur, representatives from Manipur talked to the authorities of the Andaman and Nicobar Islands to provide a piece of land for the construction of a memorial site for the Manipuri warriors in the mountain. In the year 2019, the A&N authorities agreed to the request. A piece of land was approved near the Cellular Jail. However, due to the COVID-19 pandemic, the process of the construction was significantly delayed.[27][28] The Central Government of India gave financial assistance to the Government of Manipur, regarding the construction of the memorial site in the mountain."
   
//   },

//   {
//     id:5,
//     src:"assets/images/tour14.JPG",
//     name:"Marine Park",
//     description1:"The most beautiful aspect of Marina Prak is that it is located at seashore. So you can enjoy both the secnic view of ocean with waves washing your feets and also the enjoyments in the park.There are lot of childrens play instruments are installed in the park like swings,slides etc. A strall by the sea side walk lane in marina park is worth taking in the evening with all street lights lit up on both sides .Lot of hawkers will be there selling Jhalmoori,gool-gappa etc.Ross Island could be seen from here. There is no entrance fee for Marina park.",
//     description2:"Childrens trafiic park is also adjacent to it.Kids can cycle here and learn traffic rules. Rajiv Gandhi water sports complex is also side by where one can do water sports activity like jet ski ride.There is a very beautiful statue of Rajiv Gandhi( Ex Prime Minister of India)which is about 350m from enterance and at the water front inside the watersports complex. One can also catch boat ride to ross island,viper island and north bay from aberdeen jetty connected to park.Tourist can also visit the Fishereies aquarium adjacent to it.So in a single trip, travellers could visit multiple exciting place"
//   },
//   {
//     id:6,
//     src:"assets/images/tour12.jpg",
//     name:"Clock Tower",
//     description1:"Port Blair, city, capital of  Andaman and Nicobar Islands Union territory, India, in the Bay of Bengal.It was occupied by the Japanese during World War II and was later returned to  the British during the time when Lord Mountbatten was viceory of India.12:48Port Blair is about 778 miles from Kolkata and some 738 miles from Chennai.The city lies on the hillu southeastern ",
//     description2:"Aberdeen Clock tower is located in the center of a busy marketplace in Port Blair. It was built in the memory of Indian and British soldiers who defended the islands during World War I. It is a very simple, bright yellow, obelisk shaped clock tower. People normally use this as a good meeting point."
    
//   },
//   {
//     id:7,
//     src:"assets/images/tour22.jpg",
//     name:"Elephant Beach",
//     description1:"Elephant Beach at Havelock Island is one of the most distinctive beaches in the Andaman Islands. This is a stunning beach famous for its water activity. Elephant beach is also the most visited beach in the Andaman Archipelago. Once upon a time, there were elephants on the islands they were spotted roaming around on the shores of the beach that is how the beach got its name. There was an elephant training camp close by back then but now there are no elephants that can be seen around the beach.",
//     description2:"Elephant beach can be reached by boat or by Trek at Havelock Island. Both the ways to reach Elephant beach are different. The boat ride starts at Havelock Island jetty and the trekking point starts close to the Radhanagar beach. Most of the travelers visit this place in a boat, however, those looking forward to a trek follow the route via Trek.The Elephant beach can be reached in two ways, one way is by taking a boat from the Havelock Island jetty to the beach and the other is by a trek. Most people prefer a boat ride to Elephant beach.",
    
//   },
//   {
//     id:8,
//     src:"assets/images/tour8.jpg",
//     name:"Samudrika Marine Museum",
//     description1:"Located in Port Blair, Samudrika Naval Marine Museum is a well-known tourist attraction in the Andaman Islands. This popular sightseeing place of Andaman is also known as Fisheries Museum. This place has a wide range of installations with informative coverage of the islands’ ecosystem, plants, animals, tribal communities and marine life. This museum also includes a small aquarium that houses various collections of fishes and corals and shells. On the outside you will also come across a skeleton of a blue whale that was washed ashore on the Nicobars. The Samudrika Naval Marine Museum is run by the Indian Navy and it stores five galleries dotted with history, geography, anthropology and marine life of the Island. Besides this, there is also a tiny zoo that shelters saltwater crocodiles in Haddo of Andaman Island.",
//     description2:"The museum is located at a distance of almost 9 kilometres from the central Port Blair in the Andaman Islands.Samudrika Naval Marine Museum or Fisheries Museum houses hundreds of marine species of unusual fishes, corals and shells. You can also visit a mini zoo located nearby the marine museum.The timings of the museum are from 9:00 am to 5:00 pm. Best time to visit is throughout the year, however, the best season and months to sightsee and get the best of the attraction is from November to February."

    

    
//   },
//   {
//     id:9,
//     src:"assets/images/tour21.jpg",
//     name:"Cruise Port",
//     description1:"Port Blair Harbour serves as the entry point for visiting Nicobar and Andaman Islands (marine territory comprising of 572 islands, including 37 inhabited). The city is connected with mainland India by sea (ferries) and air (to and from Kolkata, Chennai, New Delhi, Visakhapatnam, Bhubaneshwar). All flights to Andaman Islands are served by Veer Savarkar Airport (international-domestic traffic). Sea connections to mainland India (Kolkata, Chennai and Visakhapatnam) are served by Haddo Wharf (Port Blair port). In the harbour are also located INS Jarawa (Indian Navy base), as well as Air Force and Coast Guard bases.",
//     description2:"In mid-July 2020, India’s marine authorities announced plans to build a 50-slot Yacht Marina for foreign-flagged inter-island cruise ships, superyachts and pleasure boats sailing the Andaman Islands. The Yacht Marina at Port Blair Harbour is planned for completion by December 2021. The Marina (to replace the current anchorage) will provide logistics and boat repair facilities, a dedicated passenger terminal (max capacity ~1000 tourists, food court, shops). The project could also include upgrades for Port Blair's existing Passenger Terminals - at Haddo Wharf and Phoenix Bay."

    
//   },
//   {
//     id:10,
//     src:"assets/images/tour23.png",
//     name:"Hotel Sentinel",
//     description1:"Immerse in Serene Luxury: The natural beauty donned across Andaman and Nicobar Islands is well known all around the globe. To this end, this Indian Union Territory sees heavy footfall by tourists every year. The capital city - Port Blair, is the gateway to explore these gorgeous islands. Situated right in the heart of the city, our Silver Sands hotel - Sentinel, is one of the finest luxury hotels in Port Blair. We at Hotel Sentinel strive to adhere to our motto of providing our guests with a culmination of exciting experiences during their stay in Port Blair. Our well-trained staff is specially trained to provide the best service.Accommodations at Hotel Sentinel: A delightful stay during your travel expeditions can make for an unforgettable memory. At Hotel Sentinel, we have dedicated living spaces that wrap you in unique luxurious comfort, so that you feel right at home! Our rooms encompass the signature flavour of hospitality Silver Sands is most often associated with. With intricate and contemporary designs, each room at Hotel Sentinel has been crafted with professional expertise to provide a relaxing ambience. Guests can choose from any of the 4 accommodation options that we offer in Port Blair.Allow us to make your stay with us as delightful as you wish!Dining at Hotel Sentinel:At Hotel Sentinel, you will not run out of options for dining! Our property houses two lavish restaurants and one hedonistic poolside bar. Zalsa and Zest, our multi-cuisine restaurants, have extensive menus from which you can pick out your favourites. Aqua, our poolside bar, provides a relaxing environment where you can indulge in a serene time sipping on your favoured drink. All of our dining facilities are managed by highly trained chefs and their respective teams. We ensure a promising culinary adventure with every plate of food!",
//     description2:" Hosting Events at Hotel Sentinel: We look into all the probable needs of our guests and understand that hosting any kind of event requires a touch of class. Our conference hall, Sapphire has been designed with sophistication to embody all the primary necessities for events, meetings, and parties. With contemporary facilities including a fully air-conditioned space, Wi-Fi connection, projector and audio-visual facilities, Sapphire is definitely one of the choicest banquet halls in Port Blair.Exclusive Premium Facilities::Hotel Sentinel houses a fine swimming pool. You can choose to relax and rewind at this swimming pool while also enjoying signature cocktails from our very own poolside bar. Bring your swimming suits and have a relaxing dip accompanied by some fun splashes with your loved ones!"
   
//   },
//   {
//     id:11,
//     src:"assets/images/tour3.jpg",
//     name:"Rajiv Gandhi Statue",
//     description1:"Rajiv Gandhi Water Sports Complex, commonly known as just Water Sports Complex is one of the most easily accessible tourist attraction in Port Blair, loved by both tourists and locals alike. Yes, locals love this place too.Similar to most of the attractions in Andaman the complex now serves a memorial for the battle between the Andamanese and the British in 1859, popularly known as the Battle of Aberdeen.Spanning around an area of 2 Kms, this complex was built as a park for walking and relaxation and can be easily reached by taking the stairs down from the Cellular Jail. The whole complex consists of long walking area, directly above the sea that connects the front gate to the jetty on one side that is used to take boat to North Bay and Ross Island and the Marina Park on the other, which has now become a complete part of the complex.",
//     description2:"As the name suggests the complex was build as a center for water sports in the islands and offers a wide variety of water adventures mainly focused towards families.The best thing about the area is that the scenery from the complex is wonderful and has a lot of benches and chairs where you can relax and take a break from the day. The open sea area brings a lot of fresh air breeze that refreshes your mind and body.The deep blue waters allows for some great candid photographs, hard to find anywhere else in Andaman.Overall a decent place to visit. We recommend coming here after 4 P.M, because the ambiance is great and the breeze is energetic."
//   },
//   {
//     id:12,
//     src:"assets/images/tour25.jpg",
//     name:"Anthropological Museum",
//     description1:"Port Blair, the capital town of Andaman and Nicobar islands, is a stop for tourists traveling to this union territory in the Bay of Bengal. Though the nearby islands attract all the tourists, Port Blai receives its fair share of visitors, owing to its history. Once a British Penal Colony, today its famous attraction, the Cellular Jail acts as a memorial to Indian activists who fought for independence. This is not it, as this vibrant town has other interesting museums too for those who like to know more about culture, tradition and history. One of these places is the Anthropological Museum Port Blair. The museum mainly focuses on the indigenous tribes of the island.",
//     description2:"The Zonal Anthropological Museum in Port Blair was established in 1975. It is one of the best museums in town to visit. It is a well maintained museum which tells us more about this island’s local tribes. These tribes are also believed to be one of the oldest in the world. The islands have six main tribes native to this place, Onges, Sentinelese, Jarawas, Andamanese, Shompens and Nicobarese. These tribes maintain limited contact with the world, and not a lot is known about them. On a regular day one isn’t permitted to enter the tribal areas, but need to take special permission for the same. This museum is thus one of the ways to understand and know about the tribal life here. Timings of Anthropological Museum In Port Blair: 9:00 am – 1:00 pm and 1:30 pm – 4:30 pm (Monday closed)"
//   },
// ];







// description1:"Mount Manipur, formerly known as Mount Harriet[a], is the third highest peak in the Andaman and Nicobar Islands of India.[1] The mountain houses the Mount Manipur Memorial, which commemorates the Manipuri freedom fighters of the Anglo-Manipur War and the Mount Manipur National Park (Mount Harriet National Park), which is best known for its rich biodiversity in the archipelago.[2][3] On 17th October 2021, Mount Harriet was officially renamed as Mount Manipur by the Union Government of India, as a tribute to the freedom fighters of Manipur. ",
// description2:"According to Ng. Uttam, the director of the Department of Art and Culture of the Government of Manipur, representatives from Manipur talked to the authorities of the Andaman and Nicobar Islands to provide a piece of land for the construction of a memorial site for the Manipuri warriors in the mountain. In the year 2019, the A&N authorities agreed to the request. A piece of land was approved near the Cellular Jail. However, due to the COVID-19 pandemic, the process of the construction was significantly delayed.[27][28] The Central Government of India gave financial assistance to the Government of Manipur, regarding the construction of the memorial site in the mountain."
// },

// name:"Mount Harriet",
// description1:"Mount Harriet National Park, officially renamed as Mount Manipur National Park, is a national park located in the Andaman and Nicobar Islands union territory of India.[1] The park, established in 1969, covers about 4.62 km2 (18.00 mi2).[2] Mount Manipur (Mount Harriet) (383 metres (1,257 ft)[3]), which is a part of the park, is the third-highest peak in the Andaman and Nicobar archipelago next to Saddle Peak (732 metres (2,402 ft)) in North Andaman and Mount Thullier (568 metres (1,864 ft)) in Great Nicobar.The park is named in commemoration of Harriet C. Tytler, the second wife of Robert Christopher Tytler, a British army officer, an administrator, naturalist and photographer, who was appointed Superintendent of the Convict Settlement at Port Blair in the Andamans from April 1862 to February 1864.[5] Harriet is remembered for her work in documenting the monuments of Delhi and for her notes at the time of the Revolt of 1857 in India.",
// description2:"The Mount Harriet National Park was originally a reserve forest which was converted into a national park in 1979. It encompasses an area of 4,662 hectares (11,520 acres), which is likely to be extended to cover an additional area of 1,700 hectares (4,200 acres)[8] to include adjoining mountain ranges and the marine ecosystem on the eastern coast. The mountains in the park are aligned in a north–south direction with the ridges and spurs originating from it aligned in an east–west direction. The park's elevation range is from zero at the coast to the peak level of 481 metres (1,578 ft).[8] The eastern face of the park has steep slopes, and the beaches here are also formed of rocks interspersed with small sandy areas. The park is drained by many streams which rise in the hills and flow into the sea on the east.[8] The park experiences marine climatic conditions,[2] and hot and humid conditions in view of its proximity to the equator."