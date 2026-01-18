import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shift-table',
  templateUrl: './shift-table.component.html',
  styleUrls: ['./shift-table.component.scss'],
})
export class ShiftTableComponent implements OnInit {
  timeColumns: any[] = [];
  tableData: any[] = [];

  ngOnInit() {
    this.generateTimeColumns();
    this.generateTableData();
  }

  generateTimeColumns() {
    const times = [
      '1 AM',
      '2 AM',
      '3 AM',
      '4 AM',
      '5 AM',
      '6 AM',
      '7 AM',
      '8 AM',
      '9 AM',
      '10 AM',
      '11 AM',
      '12 PM',
      '1 PM',
      '2 PM',
      '3 PM',
      '4 PM',
      '5 PM',
      '6 PM',
      '7 PM',
      '8 PM',
      '9 PM',
      '10 PM',
      '11 PM',
      '12 AM',
    ];

    this.timeColumns = times.map((time) => ({
      field: time.replace(/\s/g, ''),
      header: time,
    }));
  }

  generateTableData() {
    this.tableData = [{ name: 'John' }, { name: 'Emma' }, { name: 'David' }];

    // Fill dummy values for each hour
    this.tableData.forEach((row) => {
      this.timeColumns.forEach((col) => {
        row[col.field] = '-';
      });
    });
  }
}
