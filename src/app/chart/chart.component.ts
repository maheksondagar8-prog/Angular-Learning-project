import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit {

  constructor() { }

  data:any;
  options:any

  ngOnInit(): void {
    
      this.data = {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'], 
        datasets: [
            {
                label: 'My First dataset',
                data: [150, 150, 75, 75, 150, 123, 45], 
                backgroundColor: [
                  '#ff5d00',
                  '#626262',
                  '#5400FF',
                  '#FF004E',
                  '#00C7E3',
                  '#5400FF',
                  '#ff5d00'
                  
                ],
            
            }
        ]
    };

  
    this.options = {
      responsive: true,
      scales: {
          y: {
            ticks: {
              display: false  // This hides the Y-axis ticks
            },
            grid: {
              color: '#626262',
              drawBorder: false,
              borderDash: [5,5]
            },
          },

          x:{

            ticks: {
              font: {
                size: 15
              }
            },
            grid: {
              color: '#ffffff',
              drawBorder: false
            },
          }
      }
        
    }; 
  }

}
