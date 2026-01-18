import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-placement-module',
  templateUrl: './placement-module.component.html',
  styleUrls: ['./placement-module.component.scss']
})
export class PlacementModuleComponent implements OnInit {

  constructor() { }

  Location:any[] = [
    {name: 'India'},
    {name: 'USA'},
    {name: 'Canada'},
    {name: 'UAE'}
    
  ];
  Date:any[] = [
    {name: 'Date'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];

  ngOnInit(): void {
  }

}
