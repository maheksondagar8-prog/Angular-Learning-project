import { Component, OnInit } from '@angular/core';

interface City {
  name: string,
  code: string
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  constructor() { }

  selectedCountry!: City ;

  Location:any[] = [
    {name: 'Gujrat'},
    {name: 'Rajasthan'},
    {name: 'Pune'},
    {name: 'Mumbai'}
    
  ];
  experience:any[] = [
    {name: '1 to 3 Years'},
    {name: '1 to 5 Years'},
    {name: '1 to 10 Years'},
    {name: '1 to 15 Years'}
    
  ];
  countries:any[] = [
    { value: 1, label: 'Adobe Creative Suite' },
    { value: 2, label: 'Adobe Illustrator' },
    { value: 3, label: 'Adobe Photoshop' },
    { value: 4, label: 'Figma' }
  ];

  countries1:any[] = [
    { value: 1, label: '' }, 
  ];

  ngOnInit(): void {
  }

}
