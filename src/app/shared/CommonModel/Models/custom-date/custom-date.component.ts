import { Component, OnInit } from '@angular/core';
import { CommonModelService } from 'src/app/Services/CommonModelService/common-model.service';
import { TabView } from 'primeng/tabview';
@Component({
  selector: 'app-custom-date',
  templateUrl: './custom-date.component.html',
  styleUrls: ['./custom-date.component.scss']
})
export class CustomDateComponent implements OnInit {

  showModal: boolean = false;
  positon: any;
  addApplicant: any
  date1: Date[] = [];
  selectDateYear: any
  selectedMonth: any
  dateRange: Date[] = [];
  selectedDateRange: any
  StartFilterCustomeDateRange: any
  EndFilterCustomeDateRange: any

  constructor(private _CommonModelService: CommonModelService) {
    this._CommonModelService.CommonModelSubject.subscribe((result) => {
      if (result.type == "customDate") {
        this.addApplicant = result.data;
        this.positon = this.addApplicant.position;
        this.applicantShowModel()
      }

    });
  }

  ngOnInit(): void {
  }

  applicantShowModel() {
    this.showModal = true;
  }

  HideModal() {
    this.showModal = false;
  }

}
