import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-deletejob',
  templateUrl: './deletejob.component.html',
  styleUrls: ['./deletejob.component.scss']
})
export class DeletejobComponent implements OnInit {

  @Input() deleteFiledModel: boolean = false;
  @Input() CheckedValue: any;
  @Output() hideDeleteItemTemplateModal = new EventEmitter<any>();
  @Output() cancelDelete = new EventEmitter<void>();
  @Output() SingleDelete = new EventEmitter<void>()
  @Output() MultipleDelete = new EventEmitter<void>();

  selectedItem: any;
  isLoading: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  Getactivedata(Id: any) {
    this.selectedItem = []
    this.selectedItem = Id
  }

  // close modal
  CloseDeleteModel() {
    // this.cancelDelete.emit();
    this.hideDeleteItemTemplateModal.emit();
  }

  // show multiple delete field
  ShowMultipleDeleteField() {
    debugger;
    this.MultipleDelete.emit(this.CheckedValue);
    this.hideDeleteItemTemplateModal.emit();
  }
 
  // show single delete field
  ShowSingleDeleteField() {
    debugger;
    this.SingleDelete.emit(this.selectedItem);
    this.hideDeleteItemTemplateModal.emit();
  }
}
