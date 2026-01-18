import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { SharedComponent } from './shared.component';
import { EditjobComponent } from './CommonModel/Models/editjob/editjob.component';
import { DeletejobComponent } from './CommonModel/Models/deletejob/deletejob.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import {InputTextModule} from 'primeng/inputtext';
import { CommonModelsComponent } from './CommonModel/common-models/common-models.component';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import { SkeletonModule } from 'primeng/skeleton';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputSwitchModule } from 'primeng/inputswitch';
import {CalendarModule} from 'primeng/calendar';
import { AddApplicantComponent } from './CommonModel/Models/add-applicant/add-applicant.component';
import { Template1Component } from './IdCardTemplates/template1/template1.component';
import { CustomDateComponent } from './CommonModel/Models/custom-date/custom-date.component';
import { TabViewModule } from 'primeng/tabview';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TreeModule } from 'primeng/tree';
import { TreeTableModule } from 'primeng/treetable';
@NgModule({
  declarations: [
    SharedComponent,
    EditjobComponent,
    DeletejobComponent,
    CommonModelsComponent,
    AddApplicantComponent,
    Template1Component,
    CustomDateComponent
  ],
  imports: [
    CommonModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    SharedRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SkeletonModule,
    MultiSelectModule,
    InputSwitchModule,
    CalendarModule,
    TabViewModule,
    TreeModule,
    DragDropModule,
    TreeTableModule
  ],
  exports:[
    CommonModelsComponent,
    DeletejobComponent,
    SkeletonModule,
    Template1Component,
    TreeModule,
    TreeTableModule
    // DragDropModule
  ]
})
export class SharedModule { }
