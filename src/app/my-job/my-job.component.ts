import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-my-job',
  templateUrl: './my-job.component.html',
  styleUrls: ['./my-job.component.scss']
})
export class MyJobComponent implements OnInit {

  array: any = [];
  constructor() {
    this.array=[
      { "srno": "1", "jobname": 'UI / UX Designer', "companyname": 'Evision IT Solution Pvt Ltd', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'Applied' },
      { "srno": "2", "jobname": 'UX Designer', "companyname": 'Stacknize Solution LLP', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'Interviews' },
      { "srno": "3", "jobname": 'Graphic Designer', "companyname": 'XSquare Technologies', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "4", "jobname": 'Frontend Designer', "companyname": 'Quest Infosense', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "5", "jobname": 'SaaS Product Designer', "companyname": 'Glory Web', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "6", "jobname": 'Motions Designer', "companyname": 'Neptune Technolab', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "7", "jobname": 'UI Designer', "companyname": 'Move On Consultancy', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "8", "jobname": 'Visual Designer', "companyname": 'Snesmi Technology', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "9", "jobname": 'Web Designer', "companyname": 'Prismetric Technology', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' },
      { "srno": "10", "jobname": 'Mobile App Designer', "companyname": 'Odoo India Pvt Ltd', "location": 'Gandhinagar',"appliedon":'Monday, 11 March 2024',"status":'' }
    ];
  }

  location:any[] = [
    {name: 'Gandhinagar'},
    {name: 'Rajkot'},
    {name: 'Pune'},
    {name: 'Mumbai'}
    
  ];
  Status:any[] = [
    {name: 'Active'},
    {name: 'Rejected'},
    {name: 'OnHold'},
    
  ];
  Date:any[] = [
    {name: '12 Jan'},
    {name: '11 Feb'},
    {name: '2 Aug'},
    {name: '19 April'}
    
  ];

  selectedRowId: any;
  displayBasic!: boolean;
  
  showBasicDialog(rowId:any) {
  
    if (rowId === '1') {
      this.selectedRowId = rowId; 
      this.displayBasic = true;   
    }
    // this.displayBasic = true; 
  }
  closeBasicDialog() {
    this.displayBasic = false;
  }

  changecolor(rowData: any):string{

    
    if (rowData.status === 'Applied') {
      return 'red';
    } else if (rowData.status === 'Interviews') {
      return 'green';
    } else {
      return 'gray';
    }
  }

  // accordion
  activeState: boolean[] = [true, false, false];

  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
  }


  ngOnInit(): void {
  }

}
