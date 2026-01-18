import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
interface City {
  name: string,
  code: string
}

@Component({
  selector: 'app-createjob-filter',
  templateUrl: './createjob-filter.component.html',
  styleUrls: ['./createjob-filter.component.scss']
})
export class CreatejobFilterComponent implements OnInit {

  @Output() filterChanged = new EventEmitter<string>();
  @Output() childEvent = new EventEmitter<string>();
  searchproject: any[] = [];
  SelectedFieldType: any = [];
  date: any = []
  Jobtitle: any = []
  duration: any = []
  searchText: any = [];
  private searchSubject = new Subject<string>();
  selectedFilterData: any;
  constructor() { }

  ngOnInit(): void {
    debugger
    this.GetFilterDropDownData()
    this.yearMapWithStartDate()
  }

  GetFilterDropDownData() {
    debugger
    this.searchSubject.pipe(debounceTime(2000), distinctUntilChanged()).subscribe(() => {
      this.showfilteresult();
    });
  }

  onFilterChange(event: any) {
    debugger
    const filterValue = event.target.value;
    this.filterChanged.emit(filterValue);


    this.searchSubject.next(event)
  }

  Time: any[] = [
    { name: '10:00 AM' },
    { name: '9:00 AM' },
    { name: '11:00 AM' },
    { name: '12:00 AM' }

  ];

  UnreadChat: any[] = [
    { name: 'Unread Chat' },
    { name: 'Salary' },
    { name: 'Education' },
    { name: 'Location' }

  ];
  JobStatus: any[] = [
    { name: 'Active' },
    { name: 'Hold' },
    { name: 'Inactive' },
  ];
  JobTitle: any[] = [
    { name: 'UI / UX Designer', id: 0 },
    { name: 'Trainee HR', id: 1 },
    { name: 'Trainee Software Engineer', id: 2 },
    { name: 'DotNet Developer', id: 3 }

  ];
  // Duration: any[] = [
  //   { name: '3 Month', id: 0 },
  //   { name: '6 Month', id: 1},
  //   { name: '1 Year', id: 2},
  // ];

  Duration: any[] = [
    { name: '2024', id: 0 },
    { name: '2023', id: 1 },
    { name: '2022', id: 2 },
  ];
  Date: any[] = [
    { name: '11 April', id: 0 },
    { name: '11 Feb', id: 1 },
    { name: '2 Aug', id: 2 },
    { name: '19 April', id: 3 }

  ];

  yearMapWithStartDate() {
    debugger
    const years = [2024, 2023, 2022]; // This can be replaced with your pipe/API logic

    // Map years to Duration array dynamically with start and end dates
    this.Duration = years.map((year: number, index: number) => ({
      name: year.toString(),
      id: index,
      startDate: this.getStartDate(year), // Dynamically calculate start date
      endDate: this.getEndDate(year),
    }));
  }

  getStartDate(year: number): string {
  debugger
    return new Date(Date.UTC(year, 0, 1)).toISOString().split("T")[0]; // Ensure UTC midnight
  }

  // Helper method to get the end date (31st December)
  getEndDate(year: number): string {
    return new Date(Date.UTC(year, 11, 31)).toISOString().split("T")[0]; // Ensure UTC midnight
  }

  //Drop down filter
  showfilteresult() {
    debugger

    this.yearMapWithStartDate()
    const selectedDurations = this.duration
      ? this.duration.map((item: any) => ({
        year: item.name,
        startDate: item.startDate,
        endDate: item.endDate,
      }))
      : [];


    var data: any = {
      JobType: this.SelectedFieldType ? this.SelectedFieldType.map((item: any) => item.name).join(",") : null,
      // Duration: this.duration ? this.duration.map((item: any) => item.name).join(",") : null,
      // Duration: selectedDurations.map((item: any) => item.year).join(","),
      Duration: selectedDurations.map((item: any) => ({
        startDate: item.startDate,
        endDate: item.endDate,
      })),
    };

    console.log("Create Job Filter Data:",data);
    

    this.childEvent.emit(data);

  }

  clearfilter() {
    this.date = '';
    this.duration = '';
    this.SelectedFieldType = '';
    window.location.reload();
  }
}
function next(value: any): Subject<string> {
  throw new Error('Function not implemented.');
}

