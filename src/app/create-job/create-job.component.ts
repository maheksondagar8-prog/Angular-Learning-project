import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-create-job',
  templateUrl: './create-job.component.html',
  styleUrls: ['./create-job.component.scss']
})
export class CreateJobComponent implements OnInit {

  items:any
  PageName: any = [];
  constructor() { }

  ngOnInit(): void {

    this.items = [
      { label: 'ActiveJOb', route: 'activejob' },
      { label: 'HolsJOb', route: 'holdjob' },
      { label: 'InActiveJOb', route: 'Inactivejob', },
    ];
  }

  

}
