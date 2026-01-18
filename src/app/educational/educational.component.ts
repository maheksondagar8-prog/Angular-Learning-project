import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-educational',
  templateUrl: './educational.component.html',
  styleUrls: ['./educational.component.scss']
})
export class EducationalComponent implements OnInit {

  array1:any=[];
  constructor() {

    this.array1=[
      { "InstitutionName": "Central University of Gujarat", "image": "assets/Images/Ellipse 195.png","PlacementOfficer": 'Ajay Mathasuriya', "contact": '+79 222334355', "Location":'Gandhinagar',"Engagementdate":'11/04/2024',"Comments":'10'},
      { "InstitutionName": "Dhirubhai Ambani Institute of Technology", "image": "assets/Images/Ellipse 195 (5).png","PlacementOfficer": 'Bhavin Kareliya', "contact": '+79 222334355', "Location":'Gandhinagar',"Engagementdate":'10//04/2024',"Comments":'20'},
      { "InstitutionName": "Gujarat Forensic Sciences University", "image": "assets/Images/Ellipse 195 (4).png", "PlacementOfficer": 'Dhagash Nayak', "contact": '+79 222334355',"Location":'Gandhinagar',"Engagementdate":'09/04/2024',"Comments":'10'},
      { "InstitutionName": "IIT Gandhinagar", "image": "assets/Images/Ellipse 195 (4).png","PlacementOfficer": 'Hardik Shah', "contact": '+79 222334355', "Location":'Gandhinagar',"Engagementdate":'08/04/2024',"Comments":'20'},
      { "InstitutionName": "National Institute of Computer", "image": "assets/Images/Ellipse 199.png", "PlacementOfficer": 'Manav Joshi', "contact": '+79 222334355',  "Location":'Gandhinagar',"Engagementdate":'07/04/2024',"Comments":'10'},
      { "InstitutionName": "Pandit Deendayal Petroleum University", "image": "assets/Images/Ellipse 195.png", "PlacementOfficer": 'Milan Nayak', "contact": '+79 222334355',  "Location":'Gandhinagar',"Engagementdate":'06/04/2024',"Comments":'20'},
      { "InstitutionName": "Government Polytechnic Gandhinagar", "image": "assets/Images/Ellipse 202.png","PlacementOfficer": 'Neha Parmar', "contact": '+79 222334355', "Location":'Gandhinagar',"Engagementdate":'03/04/2024',"Comments":'10'},
      { "InstitutionName": "Karnavati University", "image": "assets/Images/Ellipse 195.png","PlacementOfficer": 'Nirav Nayak', "contact": '+79 222334355', "Location":'Gandhinagar',"Engagementdate":'04/04/2024',"Comments":'20'},
      { "InstitutionName": "Shri Jairambhai Patel Institute", "image": "assets/Images/Ellipse 195.png", "PlacementOfficer": 'Saurabh Patel', "contact": '+79 222334355',"Location":'Gandhinagar',"Engagementdate":'11/04/2024',"Comments":'10'},
      
    ];
   }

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

  selectedRowId: any;
  displayBasic!: boolean;
  
  showBasicDialog(rowId:any) {
  
    if (rowId === 'Central University of Gujarat') {
      this.selectedRowId = rowId; 
      this.displayBasic = true;   
    }
    // this.displayBasic = true; 
  }
  closeBasicDialog() {
    this.displayBasic = false;
  }


  addinstitutedata!:boolean;
  addinstitute(){
    this.addinstitutedata=true;
  }
  closeaddinstituteDialog(){
    this.addinstitutedata=false;
  }

  // accordion
  activeState: boolean[] = [true, false, false];

  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
  }

  ngOnInit(): void {
  }

}
