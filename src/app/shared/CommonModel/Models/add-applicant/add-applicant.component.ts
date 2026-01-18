import { Component, OnInit } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { AttendanceService } from 'src/app/Services/attendance.service';
import { CommonModelService } from 'src/app/Services/CommonModelService/common-model.service';

@Component({
  selector: 'app-add-applicant',
  templateUrl: './add-applicant.component.html',
  styleUrls: ['./add-applicant.component.scss'],
})
export class AddApplicantComponent implements OnInit {
  showModal: boolean = false;
  positon: any;
  addApplicant: any;
  date1: Date[] = [];
  dateRange: Date[] = [];
  treeData: any[] = [];

  constructor(private _CommonModelService: CommonModelService,
    private workerService: AttendanceService,
  ) {
    this._CommonModelService.CommonModelSubject.subscribe((result) => {
      if (result.type == 'JobApplicant') {
        this.addApplicant = result.data;
        this.positon = this.addApplicant.position;
        this.applicantShowModel();
      }
    });
  }

  ngOnInit(): void {}

  applicantShowModel() {
    this.showModal = true;
  }

  HideModal() {
    this.showModal = false;
  }

  // onDateSelect(calendar: any) {
  //   debugger
  //   // Explicitly cast the date1 to Date[]
  //   const dateRange = this.date1 as Date[];

  //   console.log("Selected date is:", dateRange);

  //   // Check if both dates are selected
  //   if (dateRange && dateRange.length === 2 && dateRange[0] && dateRange[1]) {
  //     calendar.toggleclose(); // Close the calendar
  //   }
  // }

  // Triggered on date selection
  onDateSelect(calendar: any) {
    const dateRange = this.date1 as Date[];
    if (this.dateRange.length === 2) {
      // If both start and end dates are selected, close the calendar
      calendar.overlayVisible = false;
    }
  }

  // Triggered when the calendar loses focus
  onCalendarBlur(calendar: any) {
    const dateRange = this.date1 as Date[];

    if (this.dateRange.length === 1) {
      // If only the start date is selected, set the end date to the same value
      this.dateRange = [this.dateRange[0], this.dateRange[0]];
    }
    calendar.overlayVisible = false; // Close the calendar
  }

  download() {
    const element = document.querySelector('app-template1') as HTMLElement;

    html2canvas(element, {
      useCORS: true, // required for external assets
      scale: 2, // higher scale for better resolution
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('template.pdf');
    });
  }
  calculate() {
    this.workerService.calculateTotal([10, 20, 30]).then((result) => {
      console.log('Total:', result);
    });
  }
}
