import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';

interface KeyItem {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
  level: number;
  isActive: boolean;
  createdBy: string;
  modifiedBy: string;
  createdOn: string;
  modifiedOn: string;
  employeeCount: number;
  children?: KeyItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-placement-hiring',
  templateUrl: './placement-hiring.component.html',
  styleUrls: ['./placement-hiring.component.scss'],
})
export class PlacementHiringComponent implements OnInit {
  array1: any = [];
  checked: boolean = true; //toggle switch
  addcompanydata!: boolean;
  // data: KeyItem[] = [];
  // flattenedData: KeyItem[] = [];
  data: KeyItem[] = [];
  flattenedData: KeyItem[] = [];
  rawData: KeyItem[] = [];

  constructor() {
    this.array1 = [
      {
        CompanyName: 'Evision IT Solution Pvt Ltd',
        image: 'assets/Images/Ellipse 196.png',
        CompanyEmail: 'career@evisionits.com',
        contact: '+917922353322',
        Location: 'Gandhinagar',
      },
      {
        CompanyName: 'Tata Consultancy Service',
        image: 'assets/Images/Ellipse 197.png',
        CompanyEmail: 'jobs@tcs.in',
        contact: '+919876543210',
        Location: 'Pune',
      },
      {
        CompanyName: 'Oracle India Pvt Ltd',
        image: 'assets/Images/Ellipse 200.png',
        CompanyEmail: 'jobs@oracleindia.com',
        contact: '+918866445599',
        Location: 'Bangalore',
      },
      {
        CompanyName: 'Odoo India Pvt Ltd',
        image: 'assets/Images/Ellipse 195 (1).png',
        CompanyEmail: 'career@odooindia.com',
        contact: '+919897656432',
        Location: 'Mumbai',
      },
      {
        CompanyName: 'Move On Consultancy',
        image: 'assets/Images/Ellipse 199.png',
        CompanyEmail: 'work@moveonconsultancy.com',
        contact: '+919879578698',
        Location: 'Gandhinagar',
      },
      {
        CompanyName: 'Snesmi Techno Pvt Ltd',
        image: 'assets/Images/Ellipse 195.png',
        CompanyEmail: 'info@snesmi.com',
        contact: '+919825200393',
        Location: 'Ahmedabad',
      },
      {
        CompanyName: 'Mplify Technologies',
        image: 'assets/Images/Ellipse 202.png',
        CompanyEmail: 'career@mplify.com',
        contact: '+917922353323',
        Location: 'Chennai',
      },
      {
        CompanyName: 'Zignuts Technolab',
        image: 'assets/Images/Ellipse 203.png',
        CompanyEmail: 'info@zignuts.com',
        contact: '+919425298653',
        Location: 'Germany',
      },
      {
        CompanyName: 'Quest Infosense',
        image: 'assets/Images/Ellipse 204.png',
        CompanyEmail: 'career@questinfosense.com',
        contact: '+916352419879',
        Location: 'Gandhinagar',
      },
    ];
  }

  JobTitle: any[] = [
    { name: 'JobTitle' },
    { name: 'Salary' },
    { name: 'Education' },
    { name: 'Location' },
  ];
  location: any[] = [
    { name: 'Gandhinagar' },
    { name: 'Rajkot' },
    { name: 'Pune' },
    { name: 'Mumbai' },
  ];
  State: any[] = [
    { name: 'Gujrat' },
    { name: 'Maharastra' },
    { name: 'Rajsthan' },
    { name: 'UP' },
  ];
  Date: any[] = [
    { name: '12 Jan' },
    { name: '11 Feb' },
    { name: '2 Aug' },
    { name: '19 April' },
  ];

  // accordion
  activeState: boolean[] = [true, false, false];

  toggle(index: number) {
    this.activeState[index] = !this.activeState[index];
  }

  addcompany() {
    this.addcompanydata = true;
  }
  closeaddcompany() {
    this.addcompanydata = false;
  }

  ngOnInit(): void {
    debugger;
    // this.data = [
    //   {
    //     id: '1',
    //     name: 'Parent Key 1',
    //     description: 'First parent level item',
    //     level: 0,
    //     expanded: true,
    //     children: [
    //       {
    //         id: '1-1',
    //         name: 'Child Key 1.1',
    //         description: 'First child of parent 1',
    //         level: 1,
    //         parentId: '1',
    //         expanded: false,
    //         children: [
    //           {
    //             id: '1-1-1',
    //             name: 'Grandchild Key 1.1.1',
    //             description: 'Grandchild item',
    //             level: 2,
    //             parentId: '1-1',
    //           },
    //         ],
    //       },
    //       {
    //         id: '1-2',
    //         name: 'Child Key 1.2',
    //         description: 'Second child of parent 1',
    //         level: 1,
    //         parentId: '1',
    //       },
    //     ],
    //   },
    //   {
    //     id: '2',
    //     name: 'Parent Key 2',
    //     description: 'Second parent level item',
    //     level: 0,
    //     expanded: true,
    //     children: [
    //       {
    //         id: '2-1',
    //         name: 'Child Key 2.1',
    //         description: 'First child of parent 2',
    //         level: 1,
    //         parentId: '2',
    //       },
    //     ],
    //   },
    //   {
    //     id: '3',
    //     name: 'Parent Key 3',
    //     description: 'Third parent level item',
    //     level: 0,
    //   },
    // ];

    // this.flattenData();

    this.getHoldJobdata();
  }

  getHoldJobdata() {
    debugger;
    fetch('../../../assets/Json/DesignationTree.json')
      .then((res) => res.json())
      .then((jsonData) => {
        this.rawData = jsonData;
        console.log('Raw data length:', this.rawData.length);
        this.buildHierarchy();
      });
  }

  // flattenData() {
  //   this.flattenedData = [];
  //   this.flattenRecursive(this.data);
  // }

  // flattenRecursive(items: KeyItem[]) {
  //   items.forEach((item) => {
  //     this.flattenedData.push(item);
  //     if (item.expanded && item.children && item.children.length > 0) {
  //       this.flattenRecursive(item.children);
  //     }
  //   });
  // }

  // toggleExpand(item: KeyItem) {
  //   item.expanded = !item.expanded;
  //   this.flattenData();
  // }

  // drop(event: CdkDragDrop<KeyItem[]>) {
  //   if (event.previousIndex === event.currentIndex) {
  //     return;
  //   }

  //   console.log('Drop event:', {
  //     previousIndex: event.previousIndex,
  //     currentIndex: event.currentIndex,
  //     item: this.flattenedData[event.previousIndex]?.name,
  //   });

  //   const movedItem = this.flattenedData[event.previousIndex];
  //   const targetIndex = event.currentIndex;
  //   const targetItem = this.flattenedData[targetIndex];

  //   // Prevent dropping on own children
  //   if (this.isDescendant(movedItem, targetItem)) {
  //     console.log('Cannot move item to its own descendant');
  //     return;
  //   }

  //   // Clone the moved item with all its children
  //   const clonedItem = this.cloneItem(movedItem);

  //   // Remove from original position
  //   this.removeItemFromHierarchy(movedItem.id, this.data);

  //   // Get context for smart placement
  //   const prevItem =
  //     targetIndex > 0 ? this.flattenedData[targetIndex - 1] : null;
  //   const nextItem =
  //     targetIndex < this.flattenedData.length - 1
  //       ? this.flattenedData[targetIndex + 1]
  //       : null;

  //   // Smart placement logic
  //   if (event.currentIndex > event.previousIndex) {
  //     // Moving down
  //     if (targetItem && targetItem.children && targetItem.expanded) {
  //       // Drop into children if expanded
  //       this.insertAsChild(clonedItem, targetItem);
  //     } else {
  //       // Drop as sibling
  //       this.insertAsSibling(clonedItem, targetItem);
  //     }
  //   } else {
  //     // Moving up
  //     if (
  //       prevItem &&
  //       prevItem.level >= targetItem.level &&
  //       prevItem.children &&
  //       prevItem.expanded
  //     ) {
  //       // Previous item has children - add as last child
  //       this.insertAsChild(clonedItem, prevItem);
  //     } else {
  //       // Insert as sibling before target
  //       this.insertBeforeItem(clonedItem, targetItem);
  //     }
  //   }

  //   this.flattenData();
  // }

  // cloneItem(item: KeyItem): KeyItem {
  //   return {
  //     id: item.id,
  //     name: item.name,
  //     description: item.description,
  //     level: item.level,
  //     parentId: item.parentId,
  //     expanded: item.expanded,
  //     children: item.children
  //       ? item.children.map((c) => this.cloneItem(c))
  //       : undefined,
  //   };
  // }

  // isDescendant(parent: KeyItem, child: KeyItem): boolean {
  //   if (parent.id === child.id) return true;
  //   if (!parent.children) return false;

  //   for (const c of parent.children) {
  //     if (this.isDescendant(c, child)) return true;
  //   }
  //   return false;
  // }

  // removeItemFromHierarchy(itemId: string, items: KeyItem[]): boolean {
  //   for (let i = 0; i < items.length; i++) {
  //     if (items[i].id === itemId) {
  //       items.splice(i, 1);
  //       return true;
  //     }
  //     if (items[i].children) {
  //       if (this.removeItemFromHierarchy(itemId, items[i].children!)) {
  //         return true;
  //       }
  //     }
  //   }
  //   return false;
  // }

  // insertBeforeItem(item: KeyItem, target: KeyItem) {
  //   const parent = this.findParent(target.id, this.data);

  //   if (parent) {
  //     item.level = target.level;
  //     item.parentId = parent.id;
  //     const targetIndex = parent.children!.findIndex((c) => c.id === target.id);
  //     parent.children!.splice(targetIndex, 0, item);
  //     this.updateChildrenLevels(item);
  //   } else {
  //     // Root level
  //     item.level = 0;
  //     item.parentId = undefined;
  //     const targetIndex = this.data.findIndex((d) => d.id === target.id);
  //     this.data.splice(targetIndex, 0, item);
  //     this.updateChildrenLevels(item);
  //   }
  // }

  // insertAsSibling(item: KeyItem, target: KeyItem) {
  //   const parent = this.findParent(target.id, this.data);

  //   if (parent) {
  //     item.level = target.level;
  //     item.parentId = parent.id;
  //     const targetIndex = parent.children!.findIndex((c) => c.id === target.id);
  //     parent.children!.splice(targetIndex + 1, 0, item);
  //     this.updateChildrenLevels(item);
  //   } else {
  //     // Root level
  //     item.level = 0;
  //     item.parentId = undefined;
  //     const targetIndex = this.data.findIndex((d) => d.id === target.id);
  //     this.data.splice(targetIndex + 1, 0, item);
  //     this.updateChildrenLevels(item);
  //   }
  // }

  // insertAsChild(item: KeyItem, parent: KeyItem) {
  //   if (!parent.children) {
  //     parent.children = [];
  //   }
  //   item.level = parent.level + 1;
  //   item.parentId = parent.id;
  //   parent.children.push(item);
  //   parent.expanded = true;
  //   this.updateChildrenLevels(item);
  // }

  // updateChildrenLevels(item: KeyItem) {
  //   if (item.children) {
  //     item.children.forEach((child) => {
  //       child.level = item.level + 1;
  //       this.updateChildrenLevels(child);
  //     });
  //   }
  // }

  // findParent(
  //   itemId: string,
  //   items: KeyItem[],
  //   parent?: KeyItem
  // ): KeyItem | undefined {
  //   for (const item of items) {
  //     if (item.id === itemId) {
  //       return parent;
  //     }
  //     if (item.children) {
  //       const found = this.findParent(itemId, item.children, item);
  //       if (found !== undefined) {
  //         return found;
  //       }
  //     }
  //   }
  //   return undefined;
  // }

  // getIndentStyle(level: number) {
  //   return { 'padding-left': level * 30 + 10 + 'px' };
  // }

  // makeChild(item: KeyItem) {
  //   const index = this.flattenedData.findIndex((i) => i.id === item.id);
  //   if (index > 0) {
  //     const prevItem = this.flattenedData[index - 1];

  //     this.removeItemFromHierarchy(item.id, this.data);
  //     const clonedItem = this.cloneItem(item);

  //     if (!prevItem.children) {
  //       prevItem.children = [];
  //     }
  //     clonedItem.level = prevItem.level + 1;
  //     clonedItem.parentId = prevItem.id;
  //     prevItem.children.push(clonedItem);
  //     prevItem.expanded = true;

  //     this.updateChildrenLevels(clonedItem);
  //     this.flattenData();
  //   }
  // }

  // makeParent(item: KeyItem) {
  //   if (item.level === 0) return;

  //   this.removeItemFromHierarchy(item.id, this.data);
  //   const clonedItem = this.cloneItem(item);

  //   const parent = this.findItemById(item.parentId!, this.data);
  //   if (!parent) return;

  //   const grandparent = this.findParent(parent.id, this.data);

  //   if (grandparent) {
  //     clonedItem.level = parent.level;
  //     clonedItem.parentId = grandparent.id;
  //     const parentIndex = grandparent.children!.findIndex(
  //       (c) => c.id === parent.id
  //     );
  //     grandparent.children!.splice(parentIndex + 1, 0, clonedItem);
  //   } else {
  //     clonedItem.level = 0;
  //     clonedItem.parentId = undefined;
  //     const parentIndex = this.data.findIndex((d) => d.id === parent.id);
  //     this.data.splice(parentIndex + 1, 0, clonedItem);
  //   }

  //   this.updateChildrenLevels(clonedItem);
  //   this.flattenData();
  // }

  // findItemById(id: string, items: KeyItem[]): KeyItem | undefined {
  //   for (const item of items) {
  //     if (item.id === id) return item;
  //     if (item.children) {
  //       const found = this.findItemById(id, item.children);
  //       if (found) return found;
  //     }
  //   }
  //   return undefined;
  // }

  buildHierarchy() {
  debugger
    console.log('buildHierarchy called, rawData:', this.rawData);

    // Create a map for quick lookup
    const itemMap = new Map<number, KeyItem>();

    // First pass: create all items with children array
    console.log('Starting first pass...');
    this.rawData.forEach((item, index) => {
      console.log(`Processing item ${index}:`, item.id, item.name);
      itemMap.set(item.id, {
        ...item,
        children: [],
        expanded: true,
      });
    });

    console.log('ItemMap size:', itemMap.size);

    // Second pass: build the hierarchy
    this.data = [];
    console.log('Starting second pass...');
    itemMap.forEach((item) => {
      console.log(
        `Building hierarchy for:`,
        item.id,
        item.name,
        'parentId:',
        item.parentId
      );
      if (item.parentId === null) {
        // Root level item
        item.level = 0;
        this.data.push(item);
        console.log('Added as root:', item.name);
      } else {
        // Child item
        const parent = itemMap.get(item.parentId);
        if (parent) {
          // Calculate level based on parent
          item.level = parent.level + 1;
          parent.children!.push(item);
          console.log('Added as child of:', parent.name);
        } else {
          // Parent not found, treat as root
          console.log('Parent not found for:', item.name, 'treating as root');
          item.level = 0;
          this.data.push(item);
        }
      }
    });

    console.log('Root data items:', this.data.length);
    console.log('Hierarchy built:', this.data);
    this.flattenData();
    console.log('Flattened data count:', this.flattenedData.length);
    console.log('Flattened data:', this.flattenedData);
  }

  calculateLevel(itemId: number, itemMap: Map<number, KeyItem>): number {
    const item = itemMap.get(itemId);
    if (!item || item.parentId === null) {
      return 0;
    }
    return 1 + this.calculateLevel(item.parentId, itemMap);
  }

  flattenData() {
    debugger;
    this.flattenedData = [];
    this.flattenRecursive(this.data);
  }

  flattenRecursive(items: KeyItem[]) {
    items.forEach((item) => {
      this.flattenedData.push(item);
      if (item.expanded && item.children && item.children.length > 0) {
        this.flattenRecursive(item.children);
      }
    });
  }

  toggleExpand(item: KeyItem) {
    item.expanded = !item.expanded;
    this.flattenData();
  }

  drop(event: CdkDragDrop<KeyItem[]>) {
  debugger
    if (event.previousIndex === event.currentIndex) {
      return;
    }

    const movedItem = this.flattenedData[event.previousIndex];
    const targetIndex = event.currentIndex;
    const targetItem = this.flattenedData[targetIndex];

    if (this.isDescendant(movedItem, targetItem)) {
      console.log('Cannot move item to its own descendant');
      return;
    }

    const clonedItem = this.cloneItem(movedItem);
    this.removeItemFromHierarchy(movedItem.id, this.data);

    const prevItem =
      targetIndex > 0 ? this.flattenedData[targetIndex - 1] : null;

    if (event.currentIndex > event.previousIndex) {
      if (targetItem && targetItem.children && targetItem.expanded) {
        this.insertAsChild(clonedItem, targetItem);
      } else {
        this.insertAsSibling(clonedItem, targetItem);
      }
    } else {
      if (
        prevItem &&
        prevItem.level >= targetItem.level &&
        prevItem.children &&
        prevItem.expanded
      ) {
        this.insertAsChild(clonedItem, prevItem);
      } else {
        this.insertBeforeItem(clonedItem, targetItem);
      }
    }

    this.flattenData();
  }

  cloneItem(item: KeyItem): KeyItem {
    return {
      ...item,
      children: item.children
        ? item.children.map((c) => this.cloneItem(c))
        : undefined,
    };
  }

  isDescendant(parent: KeyItem, child: KeyItem): boolean {
    if (parent.id === child.id) return true;
    if (!parent.children) return false;

    for (const c of parent.children) {
      if (this.isDescendant(c, child)) return true;
    }
    return false;
  }

  removeItemFromHierarchy(itemId: number, items: KeyItem[]): boolean {
    for (let i = 0; i < items.length; i++) {
      if (items[i].id === itemId) {
        items.splice(i, 1);
        return true;
      }
      if (items[i].children) {
        if (this.removeItemFromHierarchy(itemId, items[i].children!)) {
          return true;
        }
      }
    }
    return false;
  }

  insertBeforeItem(item: KeyItem, target: KeyItem) {
    const parent = this.findParentById(target.id, this.data);

    if (parent) {
      item.level = target.level;
      item.parentId = parent.id;
      const targetIndex = parent.children!.findIndex((c) => c.id === target.id);
      parent.children!.splice(targetIndex, 0, item);
      this.updateChildrenLevels(item);
    } else {
      item.level = 0;
      item.parentId = null;
      const targetIndex = this.data.findIndex((d) => d.id === target.id);
      this.data.splice(targetIndex, 0, item);
      this.updateChildrenLevels(item);
    }
  }

  insertAsSibling(item: KeyItem, target: KeyItem) {
    const parent = this.findParentById(target.id, this.data);

    if (parent) {
      item.level = target.level;
      item.parentId = parent.id;
      const targetIndex = parent.children!.findIndex((c) => c.id === target.id);
      parent.children!.splice(targetIndex + 1, 0, item);
      this.updateChildrenLevels(item);
    } else {
      item.level = 0;
      item.parentId = null;
      const targetIndex = this.data.findIndex((d) => d.id === target.id);
      this.data.splice(targetIndex + 1, 0, item);
      this.updateChildrenLevels(item);
    }
  }

  insertAsChild(item: KeyItem, parent: KeyItem) {
    if (!parent.children) {
      parent.children = [];
    }
    item.level = parent.level + 1;
    item.parentId = parent.id;
    parent.children.push(item);
    parent.expanded = true;
    this.updateChildrenLevels(item);
  }

  updateChildrenLevels(item: KeyItem) {
    if (item.children) {
      item.children.forEach((child) => {
        child.level = item.level + 1;
        this.updateChildrenLevels(child);
      });
    }
  }

  findParentById(
    itemId: number,
    items: KeyItem[],
    parent?: KeyItem
  ): KeyItem | undefined {
    for (const item of items) {
      if (item.id === itemId) {
        return parent;
      }
      if (item.children) {
        const found = this.findParentById(itemId, item.children, item);
        if (found !== undefined) {
          return found;
        }
      }
    }
    return undefined;
  }

  getIndentStyle(level: number) {
    return { 'padding-left': level * 30 + 10 + 'px' };
  }

  makeChild(item: KeyItem) {
    const index = this.flattenedData.findIndex((i) => i.id === item.id);
    if (index > 0) {
      const prevItem = this.flattenedData[index - 1];

      this.removeItemFromHierarchy(item.id, this.data);
      const clonedItem = this.cloneItem(item);

      if (!prevItem.children) {
        prevItem.children = [];
      }
      clonedItem.level = prevItem.level + 1;
      clonedItem.parentId = prevItem.id;
      prevItem.children.push(clonedItem);
      prevItem.expanded = true;

      this.updateChildrenLevels(clonedItem);
      this.flattenData();
    }
  }

  makeParent(item: KeyItem) {
    if (item.level === 0) return;

    this.removeItemFromHierarchy(item.id, this.data);
    const clonedItem = this.cloneItem(item);

    const parent = this.findItemById(item.parentId!, this.data);
    if (!parent) return;

    const grandparent = this.findParentById(parent.id, this.data);

    if (grandparent) {
      clonedItem.level = parent.level;
      clonedItem.parentId = grandparent.id;
      const parentIndex = grandparent.children!.findIndex(
        (c) => c.id === parent.id
      );
      grandparent.children!.splice(parentIndex + 1, 0, clonedItem);
    } else {
      clonedItem.level = 0;
      clonedItem.parentId = null;
      const parentIndex = this.data.findIndex((d) => d.id === parent.id);
      this.data.splice(parentIndex + 1, 0, clonedItem);
    }

    this.updateChildrenLevels(clonedItem);
    this.flattenData();
  }

  findItemById(id: number, items: KeyItem[]): KeyItem | undefined {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children) {
        const found = this.findItemById(id, item.children);
        if (found) return found;
      }
    }
    return undefined;
  }
  
}
