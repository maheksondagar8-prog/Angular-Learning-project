
import { Component, OnInit } from '@angular/core';

interface City {
  name: string;
  code: string;
}

interface PageEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}
@Component({
    selector: 'app-employer-dashboard',
    templateUrl: './employer-dashboard.component.html',
    styleUrls: ['./employer-dashboard.component.scss']
  })
export class EmployerDashboardComponent implements OnInit {
  totalRecords: number = 120; // Total number of records

  selectedCity: City | undefined;
  selectedCities:City | undefined

  citi:any[]=[
    {name: 'New York', code: 'NY'},
    {name: 'Rome', code: 'RM'},
    {name: 'London', code: 'LDN'},
    {name: 'Istanbul', code: 'IST'},
    {name: 'Paris', code: 'PRS'}
  ]
  cities:any[] = [
    {name: 'Gnagar', code:'DG'},
    {name: 'Baroda', code:'FF'},
    {name: 'Dwarka', code:'EF'},
    {name: 'Vadodra', code:'SE'},
    {name: 'Navsari', code:'GH'}
  ];
  cities2:any[] = [
    {name: 'Gujrat', code:'NY'},
    {name: 'Kashmir',code:'RM'},
    {name: 'Kerala',code:'LDN'},
    {name: 'Aandhra',code:'IST'},
    {name: 'Bengal',code:'PRS'}
  ];
  cities3:any[] = [
    {name: '12 April', code:'RS'},
    {name: '14 July', code:'YH'},
    {name: '8 March', code:'TJ'},
    {name: '24 Sept', code:'YJ'},
    {name: '12 Dec', code:'DC'}
  ];

  Department:any[] = [
        {name: '10:00 AM'},
        {name: '9:00 AM'},
        {name: '11:00 AM'},
        {name: '12:00 AM'}
        
  ];
  Modified:any[] = [
        {name: '12 Jan'},
        {name: '11 Feb'},
        {name: '2 Aug'},
        {name: '19 April'}
        
  ];

  display: boolean = false;

  showDialog() {
      this.display = true;
  }
  display1:boolean =false;
  openDialog(){
    this.display1=true
  }

  // pagination
  first: number = 0;

  rows: number = 10;

  onPageChange(event: PageEvent) {
      this.first = event.first;
      this.rows = event.rows;
  }
  showIcons:any
  products= [
    {
      "id": "1000",
      "employer": "Ajay Mathasuriya",
      "image1":"Ajay mathasuriya.svg",
      "department": "Software Developer",
      "description": "Product Description",
      "image": "bamboo-watch.jpg",
      "price": 65,
      "mail": "mailto:ajaym@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 5,
      "date":"Apr 01 - Aprt 15, 2024",
      "status":"date",
      "icon1":"icon1"
    },
    {
      "id": "1001",
      "employer": "Saurabh Patel",
      "image1":"Saurabh patel.svg",
      "department": "UX Developer",
      "description": "Product Description",
      "image": "black-watch.jpg",
      "price": 72,
      "mail": "mailto:saurabh@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 4,
      "date":"Apr 01 - Aprt 15, 2024",
      "status":"Interviews"
    },
    {
      "id": "1002",
      "employer": "Komal Kumari",
      "image1":"Komal Kumari.svg",
      "department": "HR Executive",
      "description": "Product Description",
      "image": "blue-band.jpg",
      "price": 79,
      "mail": "mailto:komal@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "LOWSTOCK",
      "rating": 3,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "1003",
      "employer": "Tejas Varsani",
      "image1":"Tejas Varsani.svg",
      "department": "UX Designer",
      "description": "Product Description",
      "image": "blue-t-shirt.jpg",
      "price": 29,
      "mail": "mailto:tejas@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 5,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "1004",
      "employer": "Nirav Nayak",
      "image1":"Nirav Nayak.svg",
      "department": "Sitecore Developer",
      "description": "Product Description",
      "image": "bracelet.jpg",
      "price": 15,
      "mail": "mailto:career@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 4,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "1005",
      "employer": "Dhagash Nayak",
      "image1":"Dhagash Nayak.svg",
      "department": "System & Network Administrator",
      "description": "Product Description",
      "image": "brown-purse.jpg",
      "price": 120,
      "mail": "mailto:info@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "OUTOFSTOCK",
      "rating": 4,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "1006",
      "employer": "Saiyam Shah",
      "image1":"Saiyam Shah.svg",
      "department": "QA Engineer",
      "description": "Product Description",
      "image": "chakra-bracelet.jpg",
      "price": 32,
      "mail": "mailto:saiyam@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "LOWSTOCK",
      "rating": 3,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "1007",
      "employer": "Bhavin Kareliya",
      "image1":"Bhavin Kareliya.svg",
      "department": "Software Developer - AD",
      "description": "Product Description",
      "image": "galaxy-earrings.jpg",
      "price": 34,
      "mail": "mailto:bhavin@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 5,
      "date":"Apr 01 - Aprt 15, 2024",
      "status":""
    },
    {
      "id": "1008",
      "employer": "Ajay Mathasuriya",
      "image1":"Ajay mathasuriya.svg",
      "department": "Software Developer",
      "description": "Product Description",
      "image": "game-controller.jpg",
      "price": 99,
      "mail": "mailto:hr@mayourkelly.com",
      "location":"Gandhinagar",
      "inventoryStatus": "LOWSTOCK",
      "rating": 4,
      "date":"Apr 01 - Aprt 15, 2024",
      "status":""
    },
    {
      "id": "101009",
      "employer": "Saurabh Patel",
      "image1":"Saurabh patel.svg",
      "department": "UX Developer",
      "description": "Product Description",
      "image": "gaming-set.jpg",
      "price": 299,
      "mail": "mailto:saurabh@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 3,
      "date":"Apr 01 - Aprt 15, 2024",
      
    },
    {
      "id": "101009",
      "employer": "Komal Kumari",
      "image1":"Komal Kumari.svg",
      "department": "HR Executive",
      "description": "Product Description",
      "image": "gaming-set.jpg",
      "price": 299,
      "mail": "mailto:hr@evisionits.com",
      "location":"Gandhinagar",
      "inventoryStatus": "INSTOCK",
      "rating": 3,
      "date":"Apr 01 - Aprt 15, 2024",
      
    }
  ]
  getImageUrl(product: any): string {
    return `assets/images/Komal Kumari/${product.employer.toLowerCase()}.svg`;
}
data: any;

options: any;

// chart2
data1: any = {
  labels: ['Applied','Interview','Offered','Rejected','On Hold','Joining','Joined','Offer Rejected','No Response','Unfit Profile','Not Interested'],
  datasets: [
      {
          label: 'Job Status',
          padding:'20px',
          backgroundColor:'#ff5d00',
          borderColor:'#ff5d00',
          data: [80, 60, 20, 56, 26, 5, 2,80, 23, 30, 63]
      },
    
  ]
};
options1: any = {
  maintainAspectRatio: false,
  aspectRatio: 0.8,
  plugins: {
      legend: {
          labels: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
      }
  },
  scales: {
      x: {
          ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
              font: {
                  weight: 500
              }
          },
          grid: {
              color: '#ffffff',
              drawBorder: false
          }
      },
      y: {
          ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
              font: {
                  weight: 500
              },
              
              callback: function(value:any, index:any, values:any) {
                  
                  if (value >= 0 && value <= 80) {
                      return '';
                  } else {
                      return value; 
                  }
              }
          },
          grid: {
              color: '#626262',
              drawBorder: false,
              borderDash: [5,5]
          }
      }
  },
  barPercentage: 0.7
};

// options1: any = {
//   maintainAspectRatio: false,
//   aspectRatio: 0.8,
//   plugins: {
//       legend: {
//           labels: {
//               color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
              
//             }
//       }
//   },
//   scales: {
//       x: {
//           ticks: {
//               color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
//               font: {
//                   weight: 500
//               }
//           },
//           grid: {
//               color: '#ffffff',
//               drawBorder: false,
             
//           }
//       },
//       y: {
//           ticks: {
//               color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary')
//           },
//           grid: {
//               color: '#626262',
//               drawBorder: false,
//               borderDash:[5,5]
//           }
//       }
//   },
  
//   barPercentage: 0.7

// };

// chart3
data3: any = {
  labels: ['UX Developer','UX Designer','QA Engineer','Software Developer','HR','Business Analytica'],
  datasets: [
      {
          label: 'Department',
          backgroundColor:'#ff5d00',
          borderColor:'#ff5d00',
          // backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          // borderColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          data: [70, 20, 40, 80, 10, 10]
      },
    
  ]
};
options3: any = {
  maintainAspectRatio: false,
  aspectRatio: 0.8,
  plugins: {
      legend: {
          labels: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
      }
  },
  scales: {
      x: {
          ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
              font: {
                  weight: 500
              }
          },
          grid: {
              color: '#ffffff',
              drawBorder: false
             
          }
      },
      y: {
        ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
            font: {
                weight: 500
            },
            
            callback: function(value:any, index:any, values:any) {
                
                if (value >= 0 && value <= 80) {
                    return '';
                } else {
                    return value; 
                }
            }
        },
        grid: {
            color: '#626262',
            drawBorder: false,
            borderDash: [5,5]
        }
    }
  },
  
  barPercentage: 0.4
};

// chart4
data4: any = {
  labels: ['Kadi Sarva Vidhayalaya','PDPU','DA-IICT','Government Polytechnic','Nirma University','Gujarat University'],
  datasets: [
      {
          label: 'Educational / Institute',
          backgroundColor:'#ff5d00',
          borderColor:'#ff5d00',
          // backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          // borderColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          data: [70, 20, 40, 80, 10, 10]
      },
    
  ]
};
options4: any = {
  maintainAspectRatio: false,
  aspectRatio: 0.8,
  plugins: {
      legend: {
          labels: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
      }
  },
  scales: {
      x: {
          ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
              font: {
                  weight: 500
              }
          },
          grid: {
              color: '#ffffff',
              drawBorder: false
          }
      },
      y: {
        ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
            font: {
                weight: 500
            },
            
            callback: function(value:any, index:any, values:any) {
                
                if (value >= 0 && value <= 80) {
                    return '';
                } else {
                    return value; 
                }
            }
        },
        grid: {
            color: '#626262',
            drawBorder: false,
            borderDash: [5,5]
        }
    }
  },
  
  barPercentage: 0.4 
};

// chart5
data5: any = {
  labels: ['Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec','Jan','Feb','Mar'],
  datasets: [
      {
          label: 'Applicant / Month',
          backgroundColor:'#ff5d00',
          borderColor:'#ff5d00',
          // backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          // borderColor: getComputedStyle(document.documentElement).getPropertyValue('--orange-500'),
          data: [70, 20, 40, 80, 80, 10,10,70,20,40,80,10]
      },
    
  ]
};
options5: any = {
  maintainAspectRatio: false,
  aspectRatio: 0.8,
  plugins: {
      legend: {
          labels: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
          }
      }
  },
  scales: {
      x: {
          ticks: {
              color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
              font: {
                  weight: 500
              }
          },
          grid: {
              color: '#ffffff',
              drawBorder: false
          }
      },
      y: {
        ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color-secondary'),
            font: {
                weight: 500
            },
            
            callback: function(value:any, index:any, values:any) {
                
                if (value >= 0 && value <= 80) {
                    return '';
                } else {
                    return value; 
                }
            }
        },
        grid: {
            color: '#626262',
            drawBorder: false,
            borderDash: [5,5]
        }
    }
  },
  
  barPercentage: 0.7 
};







  constructor() {
    
   }
  ngOnInit(): void {
    

    this.data = {
        labels: ['JobWise', 'Website', 'Linkedin', 'Placement', 'Other'], 
        datasets: [
            {
                data: [150, 150, 75, 75, 150], 
                backgroundColor: [
                  '#ff5d00',
                  '#626262',
                  '#5400FF',
                  '#FF004E',
                  '#00C7E3'
                  
                ],
             
            }
        ]
    };

    
   this.options = {
        cutout: '60%',
        plugins: {
            legend: {
                labels: {
                    color:'#626262'
                     
                }
            }
        }
        
    };
}

 
}

