import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModelService } from 'src/app/Services/CommonModelService/common-model.service';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ReturnStatement } from '@angular/compiler';

@Component({
  selector: 'app-editjob',
  templateUrl: './editjob.component.html',
  styleUrls: ['./editjob.component.scss']
})
export class EditjobComponent implements OnInit {

  @Output() updateData = new EventEmitter<any>();
  editCompanyForm!: FormGroup;
  ShowModal: boolean = false;
  dataLoaded: boolean = false;
  EditCompanyData: any;
  roleid: any;
  editCompanydata: any;
  noRecord: boolean = false;
  positon: any;
  submitted: boolean = false;
  httpClient: any;
  IsLoading: boolean = false;
  disabled: boolean = false;
  switchdata: boolean = false;
  date1!: Date;
  dateRangeList: any[] = [];
  selectedOptions:any[]=[];
  option:any

  LeaveOption: any[] = [
    { name: "Full Day", code: 1 },
    { name: "Half Day", code: 2 }
  ]

  leaveDayOption: any = [
    { name: "Full Day", code: 1 },
    { name: "1st Half", code: 2 },
    { name: "2st Half", code: 3 }
  ]

  constructor(private _CommonModelService: CommonModelService) {

    this._CommonModelService.CommonModelSubject.subscribe((result) => {
      if (result.type == "EditActiveJob") {
        this.EditCompanyData = result.data;
        this.positon = this.EditCompanyData.position;
        this.roleid = this.EditCompanyData.RoleId;
        this.EditJobSeekerShowModel()
      }

    });
  }

  ngOnInit(): void {
    this.formValidation()
  }

  //input validation
  formValidation() {
    this.editCompanyForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      // contactNumber: new FormControl(null, [
      //   Validators.required,
      //   // Validators.pattern("^[0-9]{10}$")
      // ]),
      email: new FormControl(null, [
        Validators.required,
        Validators.pattern(
          (/^\s*\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+\s*$/)
        ),
      ]),
      switchdata: new FormControl(null)
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.editCompanyForm.controls;
  }

  //get company data
  EditJobSeekerShowModel() {
    debugger
    this.ShowModal = true;
    this.dataLoaded = false;
    this.roleid = this.EditCompanyData.RoleId;
    fetch('../../../assets/Json/activejob.json')
      .then((res) => res.json())
      .then((jsonData) => {
        this.editCompanyForm.patchValue({
          name: this.editCompanydata.JobName,
          email: this.editCompanydata.Email,
          switchdata: this.editCompanydata.Status
        });

        this.selectedOptions = this.dateRangeList.map((_, index) => {
          if (this.editCompanydata.firstOrSecondHalf === 1) {
            return this.leaveDayOption.find((option: { code: number; }) => option.code === 1);
          } else if (this.editCompanydata.firstOrSecondHalf === 2) {
            return this.leaveDayOption.find((option: { code: number; }) => option.code === 2);
          } else if (this.editCompanydata.firstOrSecondHalf === 3) {
            return this.leaveDayOption.find((option: { code: number; }) => option.code === 3);
          } else {
            return this.leaveDayOption[0];
          }
        });
      })

      this.initializeDateRange();
    // fetch('../../../assets/Json/activejob.json')
    //   .then((res) => res.json())
    //   .then((jsonData) => {
    //     this.editCompanydata = jsonData[this.roleid]
    //     this.editCompanyForm.patchValue({
    //       name: this.editCompanydata.JobName,
    //       email: this.editCompanydata.Email,
    //       switchdata:this.editCompanydata.Status
    //     });
    //     this.editCompanydata = jsonData.filter(
    //       (item: any) => item.Id === this.roleid
    //     );
    //     if (this.editCompanydata.length == 0) {
    //       this.noRecord = true;
    //     }
    //     setTimeout(() => {
    //       this.dataLoaded = true
    //     }, 1000)
    //   });

  }

  initializeDateRange(): void {
    debugger;
    if (this.editCompanydata && this.editCompanydata.startDate && this.editCompanydata.endDate) {
      const startDate = new Date(this.editCompanydata.startDate);
      const endDate = new Date(this.editCompanydata.endDate);

      // Apply validation logic
      // this.leaveTypeChangeValidate(this.editLeaveData.leaveTypeID);

      // Generate range of dates
      // this.dateRangeList = this.getDateRange(startDate, endDate);

      // Initialize dropdown options
      this.selectedOptions = this.dateRangeList.map((_, index) => {
        const filteredOptions = this.getLeaveDayOptions(index);
        return filteredOptions[0] || this.leaveDayOption[0]; // Default to Full Day
      });

      this.editCompanyForm.get('leaveDate')?.setValue([startDate, endDate]);

      // Calculate total days
      // this.totalDays = this.calculateTotalDays();

    } else {
      // Reset if data is invalid
      this.dateRangeList = [];
      this.selectedOptions = [];
      // this.totalDays = 0;
    }
  }

  
  
  getLeaveDayOptions(index: number): any[] {
    debugger
    const options = this.leaveDayOption;

    // If only one date is selected
    if (this.dateRangeList.length === 1) {
      // Check based on the value of firstOrSecondHalf
      if (this.editCompanydata.firstOrSecondHalf === 1) { // Full Day (FullLeave)
        return [options.find((option: { code: number; }) => option.code === 1) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 2) { // First Half
        return [options.find((option: { code: number; }) => option.code === 2) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 3) { // Second Half
        return [options.find((option: { code: number; }) => option.code === 3) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 4) { // Second Half + First Half (SecondHalfFullFirstHalf)
        return [
          options.find((option: { code: number; }) => option.code === 3) || options[0], // Second Half
          options.find((option: { code: number; }) => option.code === 2) || options[1]  // First Half
        ];
      } else if (this.editCompanydata.firstOrSecondHalf === 5) { // Second Half + Full Day (SecondHalfFullDay)
        return [
          options.find((option: { code: number; }) => option.code === 3) || options[0], // Second Half
          options.find((option: { code: number; }) => option.code === 1) || options[1]  // Full Day
        ];
      } else if (this.editCompanydata.firstOrSecondHalf === 6) { // Full Day + First Half (FullDayFirstHalf)
        return [
          options.find((option: { code: number; }) => option.code === 1) || options[0], // Full Day
          options.find((option: { code: number; }) => option.code === 2) || options[1]  // First Half
        ];
      } else {
        return [options[0]]; // Default case (if no match)
      }
    }

    // Handle start date selection (index 0)
    if (index === 0) {
      if (this.editCompanydata.firstOrSecondHalf === 1) { // Full Day
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 1);
        return [options.find((option: { code: number; }) => option.code === 1) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 2) { // First Half
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 2);
        return [options.find((option: { code: number; }) => option.code === 2) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 3) { // Second Half
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 3);
        return [options.find((option: { code: number; }) => option.code === 3) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 4) { // Second Half + First Half
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 3);
        return options.filter((option: { code: number; }) =>
          option.code === 2 || option.code === 3 // Show First Half and Second Half
        );
      } else if (this.editCompanydata.firstOrSecondHalf === 5) { // Second Half + Full Day
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 3);
        return options.filter((option: { code: number; }) =>
          option.code === 1 || option.code === 3 // Show Full Day and Second Half
        );
      } else if (this.editCompanydata.firstOrSecondHalf === 6) { // Full Day + First Half
        this.selectedOptions[0] = options.find((option: { code: number; }) => option.code === 1);
        return options.filter((option: { code: number; }) =>
          option.code === 1 || option.code === 2 // Show Full Day and First Half
        );
      } else {
        this.selectedOptions[0] = options[0]; // Default to the first option
        return [options[0]];
      }
    }

    // Handle end date selection (last index)
    if (index === this.dateRangeList.length - 1) {
      if (this.editCompanydata.firstOrSecondHalf === 1) { // Full Day
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 1);
        return [options.find((option: { code: number; }) => option.code === 1) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 2) { // First Half
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 2);
        return [options.find((option: { code: number; }) => option.code === 2) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 3) { // Second Half
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 3);
        return [options.find((option: { code: number; }) => option.code === 3) || options[0]];
      } else if (this.editCompanydata.firstOrSecondHalf === 4) { // Second Half + First Half
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 2);
        return options.filter((option: { code: number; }) =>
          option.code === 2 || option.code === 3 // Show First Half and Second Half
        );
      } else if (this.editCompanydata.firstOrSecondHalf === 5) { // Second Half + Full Day
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 1);
        return options.filter((option: { code: number; }) =>
          option.code === 1 || option.code === 3 // Show Full Day and Second Half
        );
      } else if (this.editCompanydata.firstOrSecondHalf === 6) { // Full Day + First Half
        this.selectedOptions[this.dateRangeList.length - 1] = options.find((option: { code: number; }) => option.code === 2);
        return options.filter((option: { code: number; }) =>
          option.code === 1 || option.code === 2 // Show Full Day and First Half
        );
      } else {
        this.selectedOptions[this.dateRangeList.length - 1] = options[0]; // Default to the first option
        return [options[0]];
      }
    }

    // For middle dates (i.e., not start or end date), filter options
    if (this.editCompanydata.firstOrSecondHalf === 1) { // Full Day
      return [options.find((option: { code: number; }) => option.code === 1) || options[0]];
    } else if (this.editCompanydata.firstOrSecondHalf === 2) { // First Half
      return [options.find((option: { code: number; }) => option.code === 2) || options[0]];
    } else if (this.editCompanydata.firstOrSecondHalf === 3) { // Second Half
      return [options.find((option: { code: number; }) => option.code === 3) || options[0]];
    } else {
      return [options[0]]; // Default case
    }
  }

  // popup hide
  HideModal() {
    this.ShowModal = false;
    this.editCompanyForm.reset();
    this.submitted = false;
  }

  //edit active data and show in console
  editdatasave() {
    debugger
    this.disabled = true;
    this.submitted = true;
    if (!this.editCompanyForm.valid) {
      this.disabled = false;
      return;
    }
    var updatedData = {
      type: 'updateData',
      roleid: this.roleid,
      name: this.editCompanyForm.value.name,
      email: this.editCompanyForm.value.email,
      switchdata: this.editCompanyForm.value.switchdata
    };

    //if (this.AddInterviewForm.valid) {
    const formData = this.editCompanyForm.value;
    console.log('AddInterviewDate:', updatedData);

    // Emit the updated data back to the parent component
    this._CommonModelService.CommonModelSubject.next(updatedData);
    this.submitted = false;
    this.ShowModal = false;
    setTimeout(() => {
      this.disabled = false;
    }, 3000);

  }

  handleChange(e: any) {
    debugger
    var isChecked = e.checked;
    console.log("Toggle switch :", isChecked);
  }


}
