import { Component, OnInit } from '@angular/core';

interface City {
  name: string,
  code: string
}

@Component({
  selector: 'app-dashboard2',
  templateUrl: './dashboard2.component.html',
  styleUrls: ['./dashboard2.component.scss']
})
export class Dashboard2Component implements OnInit {

  isSectionVisible: boolean = true;
  selectedCity!: City ;

  constructor() { }


  cities:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  cities1:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  cities2:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  cities3:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  cities4:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
  cities5:any[] = [
    {name: 'Remote'},
    {name: 'Experience'},
    {name: 'Salary'},
    {name: 'Education'},
    {name: 'Location'}
    
  ];
 
  toggleSection(){
    this.isSectionVisible = !this.isSectionVisible;
  }

  // change border color
  
  isSelected: boolean = false;

  changeborder(){
    this.isSelected = !this.isSelected;
  }

  ngOnInit(): void {
  }


}
