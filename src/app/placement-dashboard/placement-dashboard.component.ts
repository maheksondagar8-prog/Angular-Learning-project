import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-placement-dashboard',
  templateUrl: './placement-dashboard.component.html',
  styleUrls: ['./placement-dashboard.component.scss']
})
export class PlacementDashboardComponent implements OnInit {

  array: any = [];
  constructor() {
    this.array=[
      { "employee": "Ajay Mathasuriya", "image": "assets/Images/Ellipse 195.png","department": 'Software Developer', "mail": 'ajaym@evisionits.com', "location": 'Gandhinagar',"organization":'Evision IT Solution Pvt Ltd'},
      { "employee": "Saurabh Patel", "image": "assets/Images/Ellipse 195 (2).png", "department": 'UX Developer', "mail": 'saurabh@evisionits.com', "location": 'Gandhinagar',"organization":'Move On Consultancy'},
      { "employee": "Komal Kumari", "image": "assets/Images/Ellipse 177.png", "department": 'HR Executive', "mail": 'komal@evisionits.com', "location": 'Gandhinagar',"organization":'Wiseliy'},
      { "employee": "Tejas Varsani", "image": "assets/Images/Ellipse 195 (1).png", "department": 'UX Designer', "mail": 'tejas@evisionits.com', "location": 'Gandhinagar',"organization":'Mplify Technologies'},
      { "employee": "Nirav Nayak", "image": "assets/Images/Ellipse 195 (3).png", "department": 'Sitecore Developer', "mail": 'career@evisionits.com', "location": 'Gandhinagar',"organization":'Zignuts Technolab'},
      { "employee": "Dhagash Nayak", "image": "assets/Images/Ellipse 195 (4).png", "department": 'System & Network Administrator', "mail": 'info@evisionits.com', "location": 'Gandhinagar',"organization":'Quest Infosense'},
      { "employee": "Saiyam Shah", "image": "assets/Images/Ellipse 195 (6).png", "department": 'QA Engineer', "mail": 'saiyam@evisionits.com', "location": 'Gandhinagar',"organization":'Tata Consultancy Services'},
      { "employee": "Bhavin Kareliya", "image": "assets/Images/Ellipse 195 (5).png", "department": 'Software Developer - AD', "mail": 'bhavin@evisionits.com', "location": 'Gandhinagar',"organization":'Evision IT Solution Pvt Ltd'},
      { "employee": "Ajay Mathasuriya", "image": "assets/Images/Ellipse 195.png", "department": 'Software Developer', "mail": 'hr@mayourkelly.com', "location": 'Gandhinagar',"organization":'Move On Consultancy'},
      { "employee": "Saurabh Patel", "image": "assets/Images/Ellipse 195 (2).png", "department": 'UX Developer', "mail": 'saurabh@evisionits.com', "location": 'Gandhinagar',"organization":'Wiseliy'},
      { "employee": "Komal Kumari", "image": "assets/Images/Ellipse 177.png", "department": 'HR Executive', "mail": 'hr@evisionits.com', "location": 'Gandhinagar',"organization":'Mplify Technologies'},
    ];
  }

   Organization:any[] = [
    {name: 'Organization'},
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
  Date:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];

  ngOnInit(): void {
  }

}
