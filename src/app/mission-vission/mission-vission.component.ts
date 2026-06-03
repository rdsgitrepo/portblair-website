import { Component, OnInit } from '@angular/core';
import { GetLanguageDataService } from '../get-language-data.service';
declare var $: any;


@Component({
  selector: 'app-mission-vission',
  templateUrl: './mission-vission.component.html',
  styleUrls: ['./mission-vission.component.css']
})
export class MissionVissionComponent implements OnInit {
  languageData:any;
  constructor( public languageDataService:GetLanguageDataService) {
    this.languageDataService.getSelectedLanguageData().subscribe((res:any)=>{
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
   }

  ngOnInit(): void {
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

  vission: any;
  openMission(data: any) {
    console.log(data, "id check");
    this.vission = data;
    console.log(this.vission, "aaaaaaaaaaaaaa")

    console.log("myModal")
    $("#myModal").modal("show")

  }

  closeModal() {
    $("#myModal").modal("hide")
  }

}
