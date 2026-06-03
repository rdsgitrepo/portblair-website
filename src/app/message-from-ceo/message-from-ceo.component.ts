import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../spinner.service';
import { GetLanguageDataService } from '../get-language-data.service';
import { AdminApiService } from '../admin-api.service';

@Component({
  selector: 'app-message-from-ceo',
  templateUrl: './message-from-ceo.component.html',
  styleUrls: ['./message-from-ceo.component.css']
})
export class MessageFromCeoComponent implements OnInit {
  languageData:any;
  rowData: any;
  ceo: any = [];
  constructor(public aapi: AdminApiService,
    private spinner: SpinnerService, public languageDataService: GetLanguageDataService) {
    this.languageDataService.getSelectedLanguageData().subscribe((res: any) => {
      this.languageData = res;
    });
    this.languageDataService.changeSelectedLanguageData();
    this.ceoMessage();
  }

  ngOnInit(): void {
    this.loaddirectors();
  }
  loaddirectors() {
    this.aapi.getActiveBoardofDirectorsList().subscribe((res) => {
      if (res.status) {
        this.rowData = res.response;
        console.log(this.rowData, "newscreation")
        this.rowData.forEach((ele: any) => {
          if (ele.role == "CEO") {
            this.ceo.push(ele);
            console.log(ele, "ceo********************");
          }

        });
      }
    })

  }

  lastMessage: any;
  ceoMessage() {
    this.aapi.getCeoMessage().subscribe((res: any) => {
      this.lastMessage = res.response[res.response.length - 1];
      console.log(this.lastMessage, "---------Ceo Message----------------");

    });
  }

}
