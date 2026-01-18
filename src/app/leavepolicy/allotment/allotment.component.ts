import { DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { AbstractControl, NgForm, NgModel, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-allotment',
  templateUrl: './allotment.component.html',
  styleUrls: ['./allotment.component.scss'],
  providers: [DatePipe]
})
export class AllotmentComponent implements OnInit {

  @Output() nextStep = new EventEmitter<any>()
  @ViewChild('nameRef') nameRef!: NgModel;
  @ViewChild('keyCodeRef') keyCodeRef!: NgModel;
  @ViewChild('payModeeRef') payModeeRef!: NgModel;
  @ViewChild('descriptionRef') descriptionRef!: NgModel;
  @ViewChild('validFromRef') validFromRef!: NgModel;

  isLoading: boolean = false
  isSubmitted: boolean = false
  name: any;
  keyCode: any;
  description: any;
  payMode: any
  validFrom: any;
  validTo: any;
  minEndDate: any;
  maxStartDate: any
  startOfTheWeek: any
  isEnable: boolean = false
  leavePolicyDetails: any
  allotmentData: any
  constructor(private datePipe: DatePipe) { }

  ngOnInit(): void {
    this.getJsonData()
    // this.loadLeavePolicyData()

  }

  getJsonData() {
  debugger
    fetch('../../../assets/Json/leavepolicy.json')
      .then((res) => res.json())
      .then((jsonData) => {
        this.leavePolicyDetails = jsonData; // Assign fetched data
        console.log('Fetched JSON Data:', this.leavePolicyDetails);

        // Store only if not already in localStorage
        if (!localStorage.getItem('leavePolicyDetails')) {
          localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));
          console.log('Data stored in localStorage');
        } else {
          console.log('Data already exists in localStorage');
        }
      })
      .catch((error) => console.error('Error fetching JSON:', error));
  }

  // loadLeavePolicyData() {
  //   debugger
  //   let data = localStorage.getItem("leaveTypePolicyDataDetails");
  //   if (data) {
  //     let parsedData = JSON.parse(data);
  //     if (parsedData) {
  //       this.leavePolicyDetails = parsedData
  //     } else {
  //       this.leavePolicyDetails = {}; // Ensure it's an object
  //     }
  //   }
  // }


  // onSave(nameRef: any, keyCodeRef: any) {
  // debugger
  //   this.isSubmitted = true; // Mark form as submitted

  //   // Prevent submission if fields are invalid
  //   if (nameRef.invalid || keyCodeRef.invalid) {
  //     return;
  //   }

  //   console.log('Form submitted successfully:', { name: this.name, keyCode: this.keyCode });
  // }


  createAllotmentDetails() {
    debugger
    return {
      name: (this.name ?? '').trim(),
      keyCode: (this.keyCode ?? '').trim(),
      description: (this.description ?? '').trim(),
      payMode: this.payMode ? 1 : 0,
      validFrom: this.datePipe.transform(
        this.validFrom,
        'yyyy-MM-dd'
      ),
      validTo: this.datePipe.transform(
        this.validTo,
        'yyyy-MM-dd'
      ),
      isEnable: this.isEnable,
      // allotment: JSON.stringify([
      //   {
      //     description: (this.description ?? '').trim(),
      //     creditLeave: {
      //       creditMonth: this.creditMonth,
      //       noOfDay: this.noOfDay,
      //     },
      //     isReset: this.isReset,
      //     reset: {
      //       resetMonth: this.resetMonth,
      //       carryForward: this.carryForward,
      //       forwardCount: this.forwardCount,
      //       encashment: this.encashment,
      //       encashmentCount: this.encashmentCount,
      //     },
      //   },
      // ]),
    };
  }



  onSave() {
    debugger
    if (this.nameRef.invalid || this.keyCodeRef.invalid || this.payModeeRef.invalid || this.descriptionRef.invalid || this.validFromRef.invalid) {
      // Mark fields as touched to trigger validation messages
      this.nameRef.control.markAsTouched();
      this.keyCodeRef.control.markAsTouched();
      this.payModeeRef.control.markAsTouched();
      this.descriptionRef.control.markAsTouched();
      this.validFromRef.control.markAsTouched();
      return; // Stop submission if validation fails
    }

    // If valid, proceed with submission
    // console.log("Form Submitted", { name: this.name, keyCode: this.keyCode });
    let data = localStorage.getItem("leavePolicyDetails");
    if (data) {
      let parsedData = JSON.parse(data);
      if (parsedData) {
        this.leavePolicyDetails = parsedData
      } else {
        this.leavePolicyDetails = {}; // Ensure it's an object
      }
    }
    

    this.allotmentData = this.createAllotmentDetails();

    // this.leavePolicyDetails = {
    //   ...this.leavePolicyDetails,
    //   ...this.allotmentData,
    // };

    Object.assign(this.leavePolicyDetails, this.allotmentData);

    // Store updated leave policy details in local storage
    localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));

    // const objData = {
    //   index: this.activeIndex + 1,
    // };
    // this.nextStep.emit(objData);


  }

  // Triggered when the user selects a start date
  onStartDateChange(): void {
    const validFrom = this.validFrom;
    const validTo = this.validTo;
    // If start date is later than end date, reset the end date and its restrictions
    if (validFrom && validTo && validFrom > validTo) {
      this.validFrom?.setValue(null); // Clear the end date
      this.minEndDate = undefined; // Remove the restriction
    }
    this.minEndDate = validFrom ? new Date(validFrom) : undefined;
  }

//  new working code if this code run then this code add in leavepolicy components

   // @Output() nextStep = new EventEmitter<any>()
    // @ViewChild('nameRef') nameRef!: NgModel;
    // @ViewChild('keyCodeRef') keyCodeRef!: NgModel;
    // @ViewChild('payModeeRef') payModeeRef!: NgModel;
    // @ViewChild('descriptionRef') descriptionRef!: NgModel;
    // @ViewChild('validFromRef') validFromRef!: NgModel;
  
    // isLoading: boolean = false
    // isSubmitted: boolean = false
    // name: any;
    // keyCode: any;
    // description: any;
    // payMode: any
    // validFrom: any;
    // validTo: any;
    // minEndDate: any;
    // maxStartDate: any
    // startOfTheWeek: any
    // isEnable: boolean = false
    // // leavePolicyDetails: any
    // allotmentData: any;
  
    // ngOnInit(): void {
    //   this.getJsonData()
    // }
  
    // getJsonData() {
    //   debugger
    //   fetch('../../../assets/Json/leavepolicy.json')
    //     .then((res) => res.json())
    //     .then((jsonData) => {
    //       this.leavePolicyDetails = jsonData; // Assign fetched data
    //       console.log('Fetched JSON Data:', this.leavePolicyDetails);
  
    //       // Store only if not already in localStorage
    //       if (!localStorage.getItem('leavePolicyDetails')) {
    //         localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));
    //         console.log('Data stored in localStorage');
    //       } else {
    //         console.log('Data already exists in localStorage');
    //       }
    //     })
    //     .catch((error) => console.error('Error fetching JSON:', error));
    // }
  
    // loadLeavePolicyData() {
    //   debugger
    //   let data = localStorage.getItem("leaveTypePolicyDataDetails");
    //   if (data) {
    //     let parsedData = JSON.parse(data);
    //     if (parsedData) {
    //       this.leavePolicyDetails = parsedData
    //     } else {
    //       //this.leavePolicyDetails = {}; // Ensure it's an object
    //     }
    //   }
    // }
  
  
    // // onSave(nameRef: any, keyCodeRef: any) {
    // // debugger
    // //   this.isSubmitted = true; // Mark form as submitted
  
    // //   // Prevent submission if fields are invalid
    // //   if (nameRef.invalid || keyCodeRef.invalid) {
    // //     return;
    // //   }
  
    // //   console.log('Form submitted successfully:', { name: this.name, keyCode: this.keyCode });
    // // }
  
  
    // createAllotmentDetails() {
    //   debugger
    //   return {
    //     name: (this.name ?? '').trim(),
    //     keyCode: (this.keyCode ?? '').trim(),
    //     description: (this.description ?? '').trim(),
    //     payMode: this.payMode ? 1 : 0,
    //     validFrom: this.datePipe.transform(
    //       this.validFrom,
    //       'yyyy-MM-dd'
    //     ),
    //     validTo: this.datePipe.transform(
    //       this.validTo,
    //       'yyyy-MM-dd'
    //     ),
    //     isEnable: this.isEnable,
    //     // allotment: JSON.stringify([
    //     //   {
    //     //     description: (this.description ?? '').trim(),
    //     //     creditLeave: {
    //     //       creditMonth: this.creditMonth,
    //     //       noOfDay: this.noOfDay,
    //     //     },
    //     //     isReset: this.isReset,
    //     //     reset: {
    //     //       resetMonth: this.resetMonth,
    //     //       carryForward: this.carryForward,
    //     //       forwardCount: this.forwardCount,
    //     //       encashment: this.encashment,
    //     //       encashmentCount: this.encashmentCount,
    //     //     },
    //     //   },
    //     // ]),
    //   };
    // }
  
  
  
    // onSave() {
    //   debugger
    //   if (this.nameRef.invalid || this.keyCodeRef.invalid || this.payModeeRef.invalid || this.descriptionRef.invalid || this.validFromRef.invalid) {
    //     // Mark fields as touched to trigger validation messages
    //     this.nameRef.control.markAsTouched();
    //     this.keyCodeRef.control.markAsTouched();
    //     this.payModeeRef.control.markAsTouched();
    //     this.descriptionRef.control.markAsTouched();
    //     this.validFromRef.control.markAsTouched();
    //     return; // Stop submission if validation fails
    //   }
  
  
    //   // let data = localStorage.getItem("leavePolicyDetails");
    //   // if (data) {
    //   //   let parsedData = JSON.parse(data);
    //   //   if (parsedData) {
    //   //     this.leavePolicyDetails = parsedData
    //   //   } else {
    //   //     // this.leavePolicyDetails = {}; // Ensure it's an object
    //   //   }
    //   // }
  
  
    //   //this.allotmentData = this.createAllotmentDetails();
  
    //   // this.leavePolicyDetails = {
    //   //   ...this.leavePolicyDetails,
    //   //   ...this.allotmentData,
    //   // };
  
    //   //Object.assign(this.leavePolicyDetails, this.allotmentData);
  
    //   // Store updated leave policy details in local storage
    //   //localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));
  
  
    // }
  
    // // Triggered when the user selects a start date
    // onStartDateChange(): void {
    //   const validFrom = this.validFrom;
    //   const validTo = this.validTo;
    //   // If start date is later than end date, reset the end date and its restrictions
    //   if (validFrom && validTo && validFrom > validTo) {
    //     this.validFrom?.setValue(null); // Clear the end date
    //     this.minEndDate = undefined; // Remove the restriction
    //   }
    //   this.minEndDate = validFrom ? new Date(validFrom) : undefined;
    // }
  
    // // nextStep() {
    // //   if (this.activeStepIndex < this.items.length - 1) {
    // //     this.activeStepIndex++;
    // //   }
  
    // //   let data = localStorage.getItem("leavePolicyDetails");
    // //   if (data) {
    // //     let parsedData = JSON.parse(data);
    // //     if (parsedData) {
    // //       this.leavePolicyDetails = parsedData
    // //     } else {
    // //       // this.leavePolicyDetails = {}; // Ensure it's an object
    // //     }
    // //   }
  
  
    // //   this.allotmentData = this.createAllotmentDetails();
  
    // //   // this.leavePolicyDetails = {
    // //   //   ...this.leavePolicyDetails,
    // //   //   ...this.allotmentData,
    // //   // };
  
    // //   Object.assign(this.leavePolicyDetails, this.allotmentData);
  
    // //   // Store updated leave policy details in local storage
    // //   localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));
    // // }
  
  
    // // prevStep() {
    // //   if (this.activeStepIndex > 0) {
    // //     this.activeStepIndex--;
    // //   }
    // // }
  
  
    // nextStep() {
    // debugger
    //   if (this.activeStepIndex < this.items.length - 1) {
    //     // Save current step data before moving forward
    //     this.allotmentData = this.createAllotmentDetails();
    
    //     // Get existing data from localStorage
    //     let data = localStorage.getItem("leavePolicyDetails");
    //     if (data) {
    //       this.leavePolicyDetails = JSON.parse(data);
    //     } else {
    //       //this.leavePolicyDetails = {}; // Ensure it's an object
    //     }
    
    //     // Merge current step data into existing data
    //     Object.assign(this.leavePolicyDetails, this.allotmentData);
    
    //     // Store updated data in localStorage
    //     localStorage.setItem('leavePolicyDetails', JSON.stringify(this.leavePolicyDetails));
    
    //     // Move to the next step
    //     this.activeStepIndex++;
    //   }
    // }
    
    // prevStep() {
    // debugger
    //   if (this.activeStepIndex > 0) {
    //     this.activeStepIndex--;
    
    //     // Load data from localStorage for this step
    //     let data = localStorage.getItem("leavePolicyDetails");
    //     if (data) {
    //       this.leavePolicyDetails = JSON.parse(data);
    //     }
    //   }
    // }
}
