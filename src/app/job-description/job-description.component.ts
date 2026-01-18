import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
// import { DragDropModule } from '@angular/cdk/drag-drop';
export interface Employee {
  empId: number;
  name: string;
  basic: number;
  allowance: number;
}
@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.scss'],
  // imports: [DragDropModule],
})
export class JobDescriptionComponent implements OnInit {
  city!: string;
  treeData: any[] = [];
  worker!: Worker;
  payslips: any[] = [];
  constructor() {}
  employees: Employee[] = [
    { empId: 1, name: 'John', basic: 30000, allowance: 5000 },
    { empId: 2, name: 'Sara', basic: 45000, allowance: 8000 },
    { empId: 3, name: 'David', basic: 60000, allowance: 12000 },
  ];

  ngOnInit(): void {
    this.getHoldJobdata();
    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(
        new URL('../workers/attendance.worker', import.meta.url)
      );

      this.worker.onmessage = ({ data }) => {
        this.payslips = data;
        console.log('Payslip result:', data);
      };
    }
  }

  calculatePayslip() {
    this.worker.postMessage(this.employees);
  }

  ngOnDestroy() {
    this.worker?.terminate();
  }

  getHoldJobdata() {
    debugger;
    fetch('../../../assets/Json/DesignationTree.json')
      .then((res) => res.json())
      .then((jsonData) => {
        this.treeData = jsonData;
        this.treeData = this.buildHierarchy(this.treeData);
      });
  }

  buildHierarchy(list: any[]) {
    const map = new Map();
    const roots: any[] = [];

    list.forEach((item) => {
      map.set(item.id, { ...item, children: [] });
    });

    list.forEach((item) => {
      const node = map.get(item.id);

      if (item.parentId === null) {
        roots.push(node);
      } else {
        const parent = map.get(item.parentId);
        if (parent) {
          parent.children.push(node);
        }
      }
    });

    return roots;
  }

  toggle(node: any) {
    node.expanded = !node.expanded;
  }

  onDrop(event: CdkDragDrop<any>) {
    const sourceData = event.previousContainer.data;
    const targetData = event.container.data;

    if (event.previousContainer === event.container) {
      moveItemInArray(targetData, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        sourceData,
        targetData,
        event.previousIndex,
        event.currentIndex
      );

      // Update parentId
      const item = targetData[event.currentIndex];
      item.parentId = this.findParentId(targetData);
    }
  }
  findParentId(parentArray: any[]) {
    const parentNode = this.findNodeByChildren(this.treeData, parentArray);
    return parentNode ? parentNode.id : null; // null = root
  }

  findNodeByChildren(tree: any[], targetArr: any[]): any {
    for (let node of tree) {
      if (node.children === targetArr) return node;
      if (node.children?.length) {
        const found = this.findNodeByChildren(node.children, targetArr);
        if (found) return found;
      }
    }
    return null;
  }
}
