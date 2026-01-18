import { Component, EventEmitter, HostListener, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { CommonModelService } from 'src/app/Services/CommonModelService/common-model.service';
import { DeletejobComponent } from 'src/app/shared/CommonModel/Models/deletejob/deletejob.component';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
interface City {
  name: string,
  code: string
}

@Component({
  selector: 'app-activejob',
  templateUrl: './activejob.component.html',
  styleUrls: ['./activejob.component.scss']
})
export class ActivejobComponent implements OnInit {

  @Output() filteredSelectedItem = new EventEmitter<any>();
  date1!: Date;
  array: any = [];
  checked: boolean = true; //toggle switch
  city!: string; // p-dialog radio button
  overlayVisible: boolean = false;
  educationData: any;
  noRecord: boolean = false;
  dataLoaded: boolean = false;
  length: any
  createjobdata: any[] = []
  resizing = -1;
  startX = 0;
  public hiddenColumns: string[] = [];
  deleteFiledModel: boolean = false;
  itemToDelete: any;
  selectedItem: any[] = [];
  selectedFilteredItem: any[] = [];
  multipleDelete: boolean = false;
  searchText: string = '';
  demo: any = []
  Jobtitle: any = []
  duration: any = []
  tableData: any[] = [];
  SelectedFieldType: any = [];
  filteredData: any[] = []
  selectedExportType: any;


  constructor(private _CommonModelService: CommonModelService,) {
    debugger
    // Subscribe to updated data
    this._CommonModelService.CommonModelSubject.subscribe((res) => {
      if (res.type = 'updateData') {
        console.log('Received updated data:', res);
        this.updateTable(res);
      }
    });


  }

  ngOnInit(): void {
    debugger
    this.getCreateJobdata()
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
      name: 'Email',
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
      name: "Certificate",
      columnWidths: '15',
    },
    {
      name: 'Status',
      columnWidths: '15',
    },
  ];


  //get createjob data
  getCreateJobdata() {
    debugger
    this.dataLoaded = false;
    // fetch('../../../assets/Json/activejob.json')
    //   .then((res) => res.json())
    //   .then((jsonData) => {
    //     // this.createjobdata = jsonData;
    //     this.createjobdata = jsonData.map((job: any) => ({
    //       ...job,
    //       pdfName: job.certificate ? job.certificate.split('/').pop() : 'null' // Extract filename
    //     }));
    //     this.filteredData = [...this.createjobdata];
    //   })
    // setTimeout(() => {
    //   this.dataLoaded = true
    // }, 400)
    fetch('../../../assets/Json/activejob.json')
      .then((res) => res.json())
      .then((jsonData) => {
        // this.createjobdata = jsonData;

        this.createjobdata = jsonData.map((job: any) => {
          const joiningDurations = job.demo?.map((d: any) => d.JoiningDuration).join(', ') || 'N/A';
          return { ...job, JoiningDurations: joiningDurations };
        });
      })
    setTimeout(() => {
      this.dataLoaded = true
    }, 400)
  }


  Date: any[] = [
    { name: '12 Jan' },
    { name: '11 Feb' },
    { name: '2 Aug' },
    { name: '11 April' }

  ];

  JobStatus: any[] = [
    { name: 'Active' },
    { name: 'Hold' },
    { name: 'Inactive' },
  ];
  JobTitle: any[] = [
    { name: 'UI / UX Designer' },
    { name: 'Trainee HR' },
    { name: 'Trainee Software Engineer' },
    { name: 'DotNet Developer' }

  ];
  Duration: any[] = [
    { name: '3 Month' },
    { name: '6 Month' },
    { name: '1 Year' },
  ];

  ExportValue: any[] = [
    { name: 'PDF', id: 1 },
    { name: 'CSV', id: 2 }
  ]

  ActionChange() {
    debugger
    if (this.selectedExportType.name === 'CSV') {
      this.exportToExcel();
    } else if (this.selectedExportType.name === 'PDF') {
      this.exportToPDF();
    } else {
      alert('Please select a valid export type!');
    }
  }

  exportToExcel() {
    if (!this.createjobdata || this.createjobdata.length === 0) {
      alert('No data available to export!');
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(this.createjobdata);
    const workbook = { Sheets: { data: worksheet }, SheetNames: ['data'] };

    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });

    this.saveAsExcelFile(excelBuffer, 'DepartmentData');
  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    const EXCEL_TYPE =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const EXCEL_EXTENSION = '.xlsx';

    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    FileSaver.saveAs(data, `${fileName}_export_${new Date().getTime()}${EXCEL_EXTENSION}`);
  }

  exportToPDF() {
    const doc = new jsPDF();

    // Convert object keys as headers and values as rows
    const headers = Object.keys(this.createjobdata[0]).map((key) => ({
      header: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize header names
      dataKey: key,
    }));

    // Use autoTable with dynamic headers and data
    autoTable(doc, {
      columns: headers, // Dynamic headers
      body: this.createjobdata, // Data directly from the list
      startY: 10, // Table starts 10 units from the top
    });

    // Save the PDF
    doc.save('DepartmentList.pdf');
  }

  changecolor(rowData: any): string {


    if (rowData.Status === 'Awaiting Review') {
      return '#F1B44C';
    } else if (rowData.Status === 'Reviewed') {
      return 'green';
    } else {
      return 'red';
    }
  }
  jobchangecolor(rowData: any): string {

    if (rowData.Status === 'Active') {
      return 'green';
    } else if (rowData.Status === 'Hold') {
      return 'red';
    } else {
      return 'Brown';
    }

  }

  // crete job
  createjob!: boolean;
  showorcreatejobDialog() {

    this.createjob = true;
  }

  closecreatejobDialog() {
    this.createjob = false;
  }


  // candidate p-dialog
  candidate!: boolean;
  selectedRowId: any;
  showorcandidateDialog(rowId: any) {

    if (rowId === 'UI / UX Designer') {
      this.selectedRowId = rowId;
      this.candidate = true;
    }
    // this.candidate = true;   
  }
  closecandidateDialog() {
    this.candidate = false;
  }

  // candidate profile
  candidateprofile!: boolean;
  showorprofileDialog() {
    this.candidateprofile = true;

  }
  closeprofileDialog() {
    this.candidate = false;
  }

  // accordion
  activeState: boolean[] = [true, false, false];

  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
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

  //edit active job
  OpenEditActiveJobPopup(Id: any) {
    debugger
    var data = {
      RoleId: Id,
      position: 'right',
    };
    var PassData = {
      type: 'EditActiveJob',
      data: data,
    };
    this._CommonModelService.CommonModelSubject.next(PassData);
  }

  //update edit data in table
  updateTable(updatedData: any) {
    debugger
    if (Array.isArray(this.createjobdata)) {
      const index = this.createjobdata.findIndex((item: any) => item.Id === updatedData.roleid);

      if (index !== -1) {
        this.createjobdata[index].JobName = updatedData.name;
        this.createjobdata[index].Email = updatedData.email;
        this.createjobdata[index].Status = updatedData.switchdata ? '1' : '0';

        // Trigger table re-render if necessary
        this.createjobdata = [...this.createjobdata];
      }
    } else {
      console.error('tableData is not an array or is undefined.');
    }

    // if (this.createjobdata.length > 0) {
    //   this.createjobdata[0].Status = updatedData.switchdata ? '1' : '0';
    // }
  }

  //delete Active job
  @ViewChild(DeletejobComponent) deletejobChild!: any
  ShowSingleDeleteInstituteModal(Item: any) {
    debugger;
    this.deleteFiledModel = true;
    this.deletejobChild.Getactivedata(Item);
  }

  //delete single data
  SingleItemDelete(id: any) {
    debugger
    this.createjobdata = this.createjobdata.filter(
      (item: { Id: any }) => item.Id !== id
    );
    if (this.createjobdata.length == 0) {
      this.noRecord = true;
    }
    this.closedeleteModel(id)
  }

  //multiple delete
  MultipleInstituteDelete(data: any) {
    debugger
    this.createjobdata = this.createjobdata.filter((recentJob: { Id: any }) => {
      return !data.some(
        (selectedJob: { Id: any }) => selectedJob.Id === recentJob.Id
      );
    });
    this.selectedItem = [];
    this.closedeleteModel(data);
  }

  closedeleteModel(data: any) {
    debugger
    this.deleteFiledModel = false;
    data.splice(1) //for remove row
    //this.itemToDelete = null;
    this.multipleDelete = false;
  }

  //checkbox event for multiple delete 
  CheckboxChangeEvent() {
    debugger
    if (this.selectedItem.length > 0) {
      this.selectedFilteredItem = this.selectedItem.filter((item) => {
        if (item.roles && Array.isArray(item.roles)) {
          // Check if item.roles exists and is an array
          return !item.roles.some((role: any) => role.appId == 1);
        } else {
          return true;
        }
      });
    } else {
      this.selectedFilteredItem = [];
    }
    this.filteredSelectedItem.emit(this.selectedItem);
  }


  ShowMultipleDeleteActivejob() {
    debugger
    this.deleteFiledModel = true;
  }


  //searchfilter commom filter use that time call this fun
  // applyFilter(filterValue: string) {
  //   // Implement your filtering logic here
  //   if (filterValue) {
  //     this.createjobdata = this.createjobdata.filter((item: any) => item.JobName.toLowerCase().includes(filterValue.toLowerCase()));
  //   } else {
  //     this.getCreateJobdata()   // Reset to all data
  //   }
  // }


  //searchinputfilter if this use then function name add on p-table value name
  // serachinputfilter(){
  //     if (!this.searchText) {
  //       return this.createjobdata;
  //     }
  //     return this.createjobdata.filter(item =>
  //       Object.values(item).some((val: any)=>
  //         val.toString().toLowerCase().includes(this.searchText.toLowerCase())
  //       )
  //     )
  // }


  //Table data filter base on dropn down change if this worked then filteredData put in p-table value name
  OnchangeDropdown() {
    debugger
    this.filteredData = this.createjobdata.filter(item => {
      // Check if the item matches the selected filters
      const jobtype = this.SelectedFieldType.length === 0 ||
        this.SelectedFieldType.some((jobtype: { name: any; }) => jobtype.name === item.JobName);

      const jobduration = this.duration.length === 0 ||
        this.duration.some((jobduration: { name: any; }) => jobduration.name === item.JoiningDuration);
      // Return true only if the item matches both filters
      return jobtype && jobduration;
    });

  }

  //clearfilter 
  cleardata() {
    debugger
    this.demo = '';
    this.duration = '';
    this.SelectedFieldType = ''
    this.getCreateJobdata()
  }

}
