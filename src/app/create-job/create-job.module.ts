import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CreateJobRoutingModule } from './create-job-routing.module';
import { CreateJobComponent } from './create-job.component';
import { ActivejobComponent } from './Components/activejob/activejob.component';
import { HoldjobComponent } from './Components/holdjob/holdjob.component';
import { InactivejobComponent } from './Components/inactivejob/inactivejob.component';
import { TabViewModule } from 'primeng/tabview';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import {TableModule} from 'primeng/table';
import {AccordionModule} from 'primeng/accordion';
import { DialogModule } from 'primeng/dialog';
import {MultiSelectModule} from 'primeng/multiselect';
import {FileUploadModule} from 'primeng/fileupload';
import {HttpClientModule} from '@angular/common/http';
import {PaginatorModule} from 'primeng/paginator';
import {CheckboxModule} from 'primeng/checkbox';
import {CalendarModule} from 'primeng/calendar';
import { TabMenuModule } from 'primeng/tabmenu';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { CreatejobFilterComponent } from './Components/createjob-filter/createjob-filter.component';
import { SharedModule } from '../shared/shared.module';
import { TooltipModule } from 'primeng/tooltip';
@NgModule({
  declarations: [
    CreateJobComponent,
    ActivejobComponent,
    HoldjobComponent,
    InactivejobComponent,
    CreatejobFilterComponent
  ],
  imports: [
    CommonModule,
    CreateJobRoutingModule,
    TabViewModule,
    ButtonModule,
    InputTextModule,
    CardModule,
    TableModule,
    AccordionModule,
    DialogModule,
    MultiSelectModule,
    FileUploadModule,
    HttpClientModule,
    PaginatorModule,
    CheckboxModule,
    CalendarModule,
    TabMenuModule,
    OverlayPanelModule,
    SharedModule,
    TooltipModule
  ]
})
export class CreateJobModule { }
