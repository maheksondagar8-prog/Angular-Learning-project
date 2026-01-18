import { Component, OnInit } from '@angular/core';
import { CommonModelService } from '../Services/CommonModelService/common-model.service';

@Component({
  selector: 'app-job-applicant',
  templateUrl: './job-applicant.component.html',
  styleUrls: ['./job-applicant.component.scss']
})
export class JobApplicantComponent implements OnInit {

  displayDialog: boolean = false;
  displaySidebar: boolean = false;
  date1!: Date;
  array2:any=[];
  array1:any=[];
  array3:any=[];

  constructor(private _CommonModelService: CommonModelService,) {
    this.array1=[
      { "image": "assets/Images/Ellipse 196.png",
        "ApplicantName": "Aayushi Lad",
        "contact":"+919898979796","contact2":"+919974589654",
        "AppliedDate":"Thursday, 11 April 2024",
        "YOE":"Fresher",
        "FitofDesignation":"Associate UX Developer",
        "Location":'Bhavnagar',
        "skills": 'HTML, CSS, JQuery',
        "AppliedJob": 'UX Developer', 
        "status":'Awaiting Review' },

      { "image": "assets/Images/Ellipse 197.png", "ApplicantName": "Abhi Dashadiya","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Software Developer","Location":'Morbi', "skills": 'Azure, DevOps',"AppliedJob": 'UX Developer', "status":'Reviewed' },
      { "image": "assets/Images/Ellipse 195.png", "ApplicantName": "Ajay Mathasuriya","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Software Developer","Location":'Rajkot', "skills": 'Azure, DevOps', "AppliedJob": 'UX Developer', "status":'Rejected' },
      { "image": "assets/Images/Ellipse 199.png", "ApplicantName": "Ajay Padhiyar","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Associate QA Engineer","Location":'Mahesana', "skills": 'QA Engineer', "AppliedJob": 'UX Developer', "status":'Awaiting Review' },
      { "image": "assets/Images/Ellipse 200.png", "ApplicantName": "Ansh Bhajan","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Associate UX Developer","Location":'Patan', "skills": 'HTML, CSS, JQuery', "AppliedJob": 'UX Developer', "status":'Reviewed' },
      { "image": "assets/Images/Ellipse 195 (5).png", "ApplicantName": "Bhavin Kareliya","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Software Developer","Location":'Gondal', "skills": 'Azure, DevOps', "AppliedJob": 'UX Developer', "status":'Rejected' },
      { "image": "assets/Images/Ellipse 202.png", "ApplicantName": "Darshan Parmar","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Associate QA Developer","Location":'Dhoraji', "skills": 'QA Engineer', "AppliedJob": 'UX Developer', "status":'Awaiting Review' },
      { "image": "assets/Images/Ellipse 203.png", "ApplicantName": "Dev Chaudhary","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Associate UX Developer","Location":'Gandhinagar', "skills": 'HTML, CSS, JQuery', "AppliedJob": 'UX Developer', "status":'Reviewed' },
      { "image": "assets/Images/Ellipse 204.png", "ApplicantName": "Dhruv Parmar","contact":"+919898979796","contact2":"+919974589654","AppliedDate":"Thursday, 11 April 2024","YOE":"Fresher","FitofDesignation":"Software Developer","Location":'Mahesana', "skills": 'Azure, DevOps', "AppliedJob": 'UX Developer', "status":'Rejected' }, 
    ];

    this.array2=[
      {"InterviewerName":'Nirav Nayak',"image": "assets/Images/Ellipse 195 (3).png", "InterviewTitle":'Trainee UX Developer',"Date":'12/04/2024',"Feedback":''},
      {"InterviewerName":'Manav Joshi',"image": "assets/Images/Ellipse 226.png",  "InterviewTitle":'Trainee UX Developer',"Date":'12/04/2024',"Feedback":'' },
      {"InterviewerName":'Tejas Varsani',"image": "assets/Images/Ellipse 195 (1).png",  "InterviewTitle":'Trainee UX Developer',"Date":'12/04/2024',"Feedback":''  },
      {"InterviewerName":'Komal Kamari',"image": "assets/Images/Ellipse 177.png",  "InterviewTitle":'Trainee UX Developer',"Date":'12/04/2024',"Feedback":'' }
    ];

    this.array3=[
      {"ReminderDate":'Tuesday, 16 April 2024',"Description": "Today, Aayushi Lad Interview"},
      {"ReminderDate":'Wednesday, 17 April 2024',"Description": "Tomorrow, Aayushi Lad Interview"},
    ];
   }
   Time:any[] = [
    {name: '10:00 AM'},
    {name: '9:00 AM'},
    {name: '11:00 AM'},
    {name: '12:00 AM'}
    
  ];
   Modified:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];

  Applied:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];
   Job:any[] = [
    {name: 'JobTitle'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  city:any[] = [
    {name: 'Gandhinagar'},
    {name: 'Rajkot'},
    {name: 'Pune'},
    {name: 'Mumbai'}
    
  ];
  Date:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];
  Status:any[] = [
    {name: 'Active'},
    {name: 'Rejected'},
    {name: 'OnHold'},
    
  ];

  Organization: any[] = [
    { name: 'Organization' },
    { name: 'Salary' },
    { name: 'Education' },
    { name: 'Location' }

  ];

  changecolor(rowData: any):string{

    
    if (rowData.status === 'Awaiting Review') {
      return '#F1B44C';
    } else if (rowData.status === 'Reviewed') {
      return 'green';
    } else {
      return 'red';
    }
  }

  selectedRowId: any;
  displayBasic!: boolean;
  
  showBasicDialog(rowId:any) {
  
    if (rowId === 'Aayushi Lad') {
      this.selectedRowId = rowId; 
      this.displayBasic = true;   
    }
    // this.displayBasic = true; 
  }
  closeBasicDialog() {
    this.displayBasic = false;
  }

  // accordion
  activeState: boolean[] = [true, false, false];

  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
  }

  // icons button click event
  visibleSection = 1;  
  
  selectSection(section: number): void {
    this.visibleSection = section;
  }

  AddApplicant(){
    debugger
    var data = {
      RoleId: null,
      position: 'right',
    };
    var PassData = {
      type: 'JobApplicant',
      data: data,
    };
    this._CommonModelService.CommonModelSubject.next(PassData);
  }

  DateModal(){
    var data = {
      RoleId: null,
      position: 'right',
    };
    var PassData = {
      type: 'customDate',
      data: data,
    };
    this._CommonModelService.CommonModelSubject.next(PassData);
  }

  ngOnInit(): void {
  }

}
