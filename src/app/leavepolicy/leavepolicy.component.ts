import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, NgModel, Validators } from '@angular/forms';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-leavepolicy',
  templateUrl: './leavepolicy.component.html',
  styleUrls: ['./leavepolicy.component.scss'],
  providers: [DatePipe]
})
export class LeavepolicyComponent implements OnInit {

  activeStepIndex = 0
  items: MenuItem[];
  datepipe: any;
  leavePolicyDetails: any[] = []

  constructor(private datePipe: DatePipe) {
    this.items = [
      { label: 'Allotment', icon: 'pi pi-user' },
      { label: 'Credit Request', icon: 'pi pi-ticket' },
    ];
  }

  ngOnInit(): void {
    this.getJsonData()
    // this.loadLeavePolicyData()
    this.initialRulesState = JSON.parse(JSON.stringify(this.rules)); // Deep copy
  }


  nextStep() {
    debugger
    if (this.activeStepIndex < this.items.length - 1) {
      // Save current step data before moving forward
      // this.allotmentData = this.createAllotmentDetails();

      // Get existing data from localStorage
      let data = localStorage.getItem("leavePolicyDetails");
      if (data) {
        this.leavePolicyDetails = JSON.parse(data);
      } else {
        //this.leavePolicyDetails = {}; // Ensure it's an object
      }

      // Merge current step data into existing data
      // Object.assign(this.leavePolicyDetails, this.allotmentData);

      // Store updated data in localStorage
      localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));

      // Move to the next step
      this.activeStepIndex++;
    }
  }

  prevStep() {
    debugger
    if (this.activeStepIndex > 0) {
      this.activeStepIndex--;

      // Load data from localStorage for this step
      let data = localStorage.getItem("leavePolicyDetails");
      if (data) {
        this.leavePolicyDetails = JSON.parse(data);
      }
    }
  }

  @Input() leavePolicyId: any;
  @Input() activeIndex: any
  // @Output() nextStep = new EventEmitter<object>()
  @Output() previousStep = new EventEmitter<any>()

  isLoading: boolean = false;
  submitted: boolean = false;
  rules: any[] = [];
  initialRulesState: any;
  creditReqData: any
  creditData: any
  // isEncash: any; change this
  effectivemonth: any[] = [
    { name: 'Year', code: 1 },
    { name: 'Month', code: 2 },
    { name: 'Day', code: 3 },
  ];
  maxReqAllowedPeriod: any[] = [
    { name: 'Month', code: 2 },
    { name: 'Day', code: 3 },
  ];
  joiningDate: any[] = [
    { name: 'Date of Joining', code: 1 },
    { name: 'Date of Confirmation', code: 2 },
  ];
  yeartype: any[] = [
    { effective: 'One time', code: 1 },
    { effective: 'Yearly', code: 2 },
    { effective: 'Monthly', code: 3 },
    { effective: 'Half Yearly', code: 4 },
    { effective: 'triannually', code: 5 },
    { effective: 'quarterly', code: 6 },
    { effective: 'bi monthly', code: 7 },
    { effective: 'semi monthly', code: 8 },
    { effective: 'bi weekly', code: 9 },
    { effective: 'weekly', code: 10 },

  ];

  lastDay: any[] = [
    { name: '1st', code: 1 },
    { name: '2nd', code: 2 },
    { name: '3rd', code: 3 },
    { name: '4th', code: 4 },
    { name: '5th', code: 5 },
    { name: '6th', code: 6 },
    { name: '7th', code: 7 },
    { name: '8th', code: 8 },
    { name: '9th', code: 9 },
    { name: '10th', code: 10 },
    { name: '11th', code: 11 },
    { name: '12th', code: 12 },
    { name: '13th', code: 13 },
    { name: '14th', code: 14 },
    { name: '15th', code: 15 },
    { name: '16th', code: 16 },
    { name: '17th', code: 17 },
    { name: '18th', code: 18 },
    { name: '19th', code: 19 },
    { name: '20th', code: 20 },
    { name: '21st', code: 21 },
    { name: '22nd', code: 22 },
    { name: '23rd', code: 23 },
    { name: '24th', code: 24 },
    { name: '25th', code: 25 },
    { name: '26th', code: 26 },
    { name: '27th', code: 27 },
    { name: '28th', code: 28 },
    { name: '29th', code: 29 },
    { name: '30th', code: 30 },
    { name: '31st', code: 31 },
    { name: 'last day', code: 32 },
    { name: 'policy date', code: 33 },
    { name: 'joining date', code: 34 },
    { name: 'birth date', code: 35 }
  ]

  carryforward: any[] = [
    { name: 'Carry Forward', code: 1 },
    { name: 'Carry Forward with Expiry', code: 2 },
    { name: 'Carry Forward with Overall Limit', code: 3 },
  ];

  months: any[] = [
    { name: 'January', code: 1 },
    { name: 'February', code: 2 },
    { name: 'March', code: 3 },
    { name: 'April', code: 4 },
    { name: 'May', code: 5 },
    { name: 'June', code: 6 },
    { name: 'July', code: 7 },
    { name: 'August', code: 8 },
    { name: 'September', code: 9 },
    { name: 'October', code: 10 },
    { name: 'November', code: 11 },
    { name: 'December', code: 12 },
    { name: 'policy month', code: 13 },
    { name: 'birth month', code: 14 },
  ]
  category: any[] = [
    { name: 'Percentage', code: 1 },
    { name: 'Units', code: 2 },
  ];


  getJsonData() {
    debugger
    fetch('../../../assets/Json/creditLeave.json')
      .then((res) => res.json())
      .then((jsonData) => {
        this.creditData = jsonData; // Assign fetched data
        console.log('Fetched JSON Data:', this.creditData);

        // Store only if not already in localStorage
        if (!localStorage.getItem('leavePolicyDetails')) {
          localStorage.setItem('leavePolicyDetails', JSON.stringify(this.creditData));
          console.log('Data stored in localStorage');
        } else {
          console.log('Data already exists in localStorage');
        }
      })
      .catch((error) => console.error('Error fetching JSON:', error));
      this.loadLeavePolicyData()
  }
  parsedData: any
  loadLeavePolicyData() {
    debugger
    let data = localStorage.getItem("leavePolicyDetails"); // Use the correct key
    if (data) {
      this.parsedData = JSON.parse(data);
      if (this.parsedData && typeof this.parsedData.allotment == 'string') {
        this.parsedData.allotment = JSON.parse(this.parsedData.allotment); // Load existing rules
      }
      if (Array.isArray(this.parsedData.allotment)) {
        this.creditData = this.parsedData;
      }
    }
  }
  
  //small input validation
  validateNumberInput(event: KeyboardEvent) {
    const inputChar = event.key;
    if (!/[\d.]/.test(inputChar)) {
      event.preventDefault();
    }
  }
  // add new rule click event
  addNewRule() {
  debugger
    if (this.creditData && this.creditData.allotment) {
      const newAllotment = JSON.parse(JSON.stringify(this.creditData.allotment));
      this.creditData.allotment.push(newAllotment); // Add the new allotment
    }
  }
  //delete rules
  deleteRule(index: number) {
    this.rules.splice(index, 1);
  }
  //save credit req data
  saveCreaditReq() {
    // this.submitted = true;
    // this.isLoading = true;
    console.log("CreaditLeaveReq Data:", this.rules)
    // this.resetData()
  }
  //reset All data after save
  resetData() {
    this.rules = JSON.parse(JSON.stringify(this.initialRulesState));
  }
  //go to prev
  gotoPrev() {
    localStorage.setItem('leaveTypePolicyDataDetails', JSON.stringify(this.creditData));
    const obj = {
      index: this.activeIndex - 1,
    }
    this.previousStep.emit(obj);
  }
  //go to next 
  nextPage() {
    debugger
    if (this.leavePolicyId) {                     // For edit 
      const leaveData = localStorage.getItem("leaveTypePolicyDataDetails");
      if (leaveData) {
        const storedData = JSON.parse(leaveData)
        const objData = {
          index: this.activeIndex + 1,
          leaveDetails: storedData
        };
        // this.nextStep.emit(objData);
      }
    }
    else {

      if (this.parsedData.allotmentType == 2) {
        if (this.creditData && (this.creditData.allotment || this.creditData.allotment > 0)) {
          const allotmentStringified = JSON.stringify(this.creditData.allotment);
          const dataToSave = { ...this.creditData, allotment: allotmentStringified };
          localStorage.setItem("leaveTypePolicyDataDetails", JSON.stringify(dataToSave));
        }
      }

      const objData = {
        index: this.activeIndex + 1,
      }
      // this.nextStep.emit(objData);
    }

  }
}
