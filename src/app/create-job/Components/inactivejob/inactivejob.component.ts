import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-inactivejob',
  templateUrl: './inactivejob.component.html',
  styleUrls: ['./inactivejob.component.scss']
})
export class InactivejobComponent implements OnInit {

  noRecord: boolean = false;
  dataLoaded: boolean = false;
  length:any
  createjobdata:any[]=[]
  resizing = -1;
  startX= 0;
  public hiddenColumns: string[] = [];
  inactivejobdata:any
  SearchJobType: any;
  FilterJobDuration: any;
  filteredData: any[]=[];
  constructor() { }

  ngOnInit(): void {
    this.getInActiveJobdata() 
  }

  columns: any = [
    {
      name: 'Job Title',
      columnWidths: '25',
    },
    {
      name: 'No. of People Hire this job',
      columnWidths: '15',
    },
    {
      name: 'Joining Duration',
      columnWidths: '15',
    },
    {
      name: 'Job Post Date',
      columnWidths: '15',
    },
    {
      name: 'Status',
      columnWidths: '15',
    },
  ];


  //get Inactive Job data
  getInActiveJobdata() {
    this.dataLoaded = false;
    fetch('../../../assets/Json/inactivejob.json')
        .then((res) => res.json())
        .then((jsonData) => {
          this.inactivejobdata = jsonData;
          this.filteredData = this.inactivejobdata
        })
        setTimeout(() => {
          this.dataLoaded = true
        }, 400)
  }

  changecolor(rowData: any):string{

    
    if (rowData.Status === 'Awaiting Review') {
      return '#F1B44C';
    } else if (rowData.Status === 'Reviewed') {
      return 'green';
    } else {
      return 'red';
    }
  }
  jobchangecolor(rowData: any):string{

    if (rowData.Status === 'Active') {
      return 'green';
    } else if (rowData.Status === 'Hold') {
      return 'red';
    }else{
      return 'Brown';
    }

  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (this.resizing >= 0) {
      const offset = event.clientX - this.startX;
      const newWidth =
        parseFloat(this.columns[this.resizing].columnWidths) +
        (offset / window.innerWidth) * 100;
      this.columns[this.resizing].columnWidths = newWidth;
      this.startX = event.clientX;
    }
  }
  
  @HostListener('document:mouseup', ['$event'])
  onMouseUp(event: MouseEvent) {
    if (this.resizing >= 0) {
      this.resizing = -1;
    }
  }

  startResizing(event: MouseEvent, index: number) {
    event.preventDefault();
    this.resizing = index;
    this.startX = event.clientX;
  }

  stopResizing() {
    this.resizing = -1;
  }

  //#region on checkbox check hide/show column
  public isHidden(columnName: string): boolean {
    return this.hiddenColumns.indexOf(columnName) > -1;
  }

  public isDisabled(columnName: string): boolean {
    return (
      this.columns.length - this.hiddenColumns.length === 1 &&
      !this.isHidden(columnName)
    );
  }

  public hideColumn(columnName: string): void {
    const hiddenColumns = this.hiddenColumns;

    if (!this.isHidden(columnName)) {
      hiddenColumns.push(columnName);
    } else {
      hiddenColumns.splice(hiddenColumns.indexOf(columnName), 1);
    }
  }

  //searchfilter
  applyFilter(filterValue: string) {
      // Implement your filtering logic here
      if (filterValue) {
        this.inactivejobdata = this.inactivejobdata.filter((item:any) => item.JobName.toLowerCase().includes(filterValue.toLowerCase()));
      } else {
        this. getInActiveJobdata()  // Reset to all data
      }
    }

    //filterdata base on dropn down
  GetFilterDataFn(event:any){
    debugger
      this.dataLoaded = false;
      this.SearchJobType = event.JobType;
      this.FilterJobDuration= event.Duration;
      this.filterDropDownJobs();
    }
    
     //filterdata base on dropn down
    filterDropDownJobs() {
    debugger
      if (this.SearchJobType|| this.FilterJobDuration) {
        this.filteredData = this.inactivejobdata.filter((job:any) => {
          const jobTypeMatch = this.SearchJobType ? this.SearchJobType.includes(job.JobName) : true;
          const durationMatch = this.FilterJobDuration ? this.FilterJobDuration.includes(job.JoiningDuration) : true;
          return jobTypeMatch && durationMatch
        });
      } else {
        this. getInActiveJobdata()
      }
      this.dataLoaded = true;
    }
}
