import { Component, OnInit } from '@angular/core';

interface City {
  name: string,
  code: string
}

@Component({
  selector: 'app-placement-jobseeker',
  templateUrl: './placement-jobseeker.component.html',
  styleUrls: ['./placement-jobseeker.component.scss']
})
export class PlacementJobseekerComponent implements OnInit {

  date1!: Date;
  selectedCity!: City ;
  array1:any=[];
  constructor() {

    this.array1=[
      { "employee": "Aayushi Lad", "image": "assets/Images/Ellipse 196.png","department": 'UX Developer', "mail": 'aayushi@evisionits.com', "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": 'Fresher', "status":'Applied'},
      { "employee": "Abhi Dashadiya", "image": "assets/Images/Ellipse 197.png", "department": 'Software Developer', "mail": 'abhi@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": '3', "status":'Interview'},
      { "employee": "Ansh Bhojak", "image": "assets/Images/Ellipse 200.png", "department": 'UX Developer', "mail": 'ansh@evisionits.com', "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": 'Fresher', "status":'HR'},
      { "employee": "Ajay Mathasuriya", "image": "assets/Images/Ellipse 195 (1).png", "department": 'Software Developer', "mail": 'ajaym@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": '8', "status":'Rejected'},
      { "employee": "Ajay Padhiyar", "image": "assets/Images/Ellipse 199.png", "department": 'QA Engineer', "mail": 'ajayp@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": 'Fresher', "status":'OnHold'},
      { "employee": "Bhavin Kareliya", "image": "assets/Images/Ellipse 195.png", "department": 'Software Developer', "mail": 'bhavin@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": '3', "status":'Offered'},
      { "employee": "Darshan Parmar", "image": "assets/Images/Ellipse 202.png", "department": 'QA Engineer', "mail": 'darshanp@evisionits.com', "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": 'Fresher', "status":'Joining'},
      { "employee": "Dev Chaudhary", "image": "assets/Images/Ellipse 203.png", "department": 'UX Developer', "mail": 'dev@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": 'Fresher', "status":'Offer Rejected'},
      { "employee": "Dhruv Parmar", "image": "assets/Images/Ellipse 204.png", "department": 'Software Developer', "mail": 'dhruvp@evisionits.com',  "skills": 'HTML',"skill1": 'CSS',"skill2": 'JS', "Experience": '2', "status":'In Review'},
      
    ];
   }


   JobTitle:any[] = [
    {name: 'JobTitle'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  location:any[] = [
    {name: 'Gandhinagar'},
    {name: 'Rajkot'},
    {name: 'Pune'},
    {name: 'Mumbai'}
    
  ];
  State:any[] = [
    {name: 'Gujrat'},
    {name: 'Maharastra'},
    {name: 'Rajsthan'},
    {name: 'UP'}
    
  ];
  Date:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];


  cities:any[] = [
    {name: 'Gandhinagar'},
    {name: 'Surat'},
    {name: 'Rajkot'},
    {name: 'Ahemdabad'},
    {name: 'Vadodra'}
    
  ];

  jobtype:any[] = [
    {name: 'Full Time'},
    {name: 'Half Time'}

  ];
  Time:any[] = [
    {name: 'Day Shift'},
    {name: 'Night shift'}
   
  ];
  days:any[] = [
    {name: '1 to 3 days'},
    {name: '1 to 5 days'},
    {name: '1 to 6 days'},
  ];

  changecolor(rowData: any):string{

    if (rowData.status === 'Applied') {
      return '#388ED8';
    } else if (rowData.status === 'Interview') {
      return '#F0AD4E';
    } else if (rowData.status === 'Rejected')  {
      return 'red';
    } else if (rowData.status === 'OnHold') {
      return '#FF5D00';
    } else if (rowData.status === 'Joining'){
      return 'green';
    }else if(rowData.status === 'Offered'){
      return '#388ED8';
    }else if(rowData.status === 'Offer Rejected'){
      return 'red';
    }else{
      return '#3F77A7'
    }
  }

  // accordion
  activeState: boolean[] = [true, false, false];
    
  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
  }

  // add seeker data
  addseekerdata!:boolean;

  addtoseeker(){
    this.addseekerdata=true;
  }

  closetoseeker(){
    this.addseekerdata=false;
  }

  // display seeker data

  seekerdata!:boolean;
  selectedRowId: any;

  displayseekerdata(rowId:any){

    if (rowId === 'Aayushi Lad')
    {
      this.selectedRowId = rowId; 
      this.seekerdata=true;   
    }
    // this.seekerdata=true;
  }

  closeseeker(){
    this.seekerdata=false;
  }

  ngOnInit(): void {
  }

}
