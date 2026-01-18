import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CreateJobModule } from './create-job/create-job.module';
import { DropdownModule} from 'primeng/dropdown';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import {ProgressBarModule} from 'primeng/progressbar';
import {InputTextareaModule} from 'primeng/inputtextarea';
import { CardModule } from 'primeng/card';
import { TabViewModule } from 'primeng/tabview';
import {TableModule} from 'primeng/table';
import {AccordionModule} from 'primeng/accordion';
import { DialogModule } from 'primeng/dialog';
import {MultiSelectModule} from 'primeng/multiselect';
import {FileUploadModule} from 'primeng/fileupload';
import {HttpClientModule} from '@angular/common/http';
import {PaginatorModule} from 'primeng/paginator';
import {CheckboxModule} from 'primeng/checkbox';
import {CalendarModule} from 'primeng/calendar';
import { PlacementModuleComponent } from './placement-module/placement-module.component';
import { MyJobComponent } from './my-job/my-job.component';
import { PlacementDashboardComponent } from './placement-dashboard/placement-dashboard.component';
import { PlacementJobseekerComponent } from './placement-jobseeker/placement-jobseeker.component';
import { PlacementHiringComponent } from './placement-hiring/placement-hiring.component';
import { Dashboard2Component } from './dashboard2/dashboard2.component';
import { ProfileComponent } from './profile/profile.component';
import { JobDescriptionComponent } from './job-description/job-description.component';
import {InputSwitchModule} from 'primeng/inputswitch';
import { JobApplicantComponent } from './job-applicant/job-applicant.component';
import {SidebarModule} from 'primeng/sidebar';
import { EducationalComponent } from './educational/educational.component';
import {ChartModule} from 'primeng/chart';
import { EmployerDashboardComponent } from './employer-dashboard/employer-dashboard.component';
import { ChartComponent } from './chart/chart.component';
import { TooltipModule } from 'primeng/tooltip';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { TabMenuModule } from 'primeng/tabmenu';
import { SharedModule } from './shared/shared.module';
import { StepsModule } from 'primeng/steps';
import { LeavepolicyComponent } from './leavepolicy/leavepolicy.component';
import { AllotmentComponent } from './leavepolicy/allotment/allotment.component';
import { CreditReqComponent } from './leavepolicy/credit-req/credit-req.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ShiftTableComponent } from './shift-table/shift-table.component';
@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    PlacementModuleComponent,
    MyJobComponent,
    PlacementDashboardComponent,
    PlacementJobseekerComponent,
    PlacementHiringComponent,
    Dashboard2Component,
    ProfileComponent,
    JobDescriptionComponent,
    JobApplicantComponent,
    EducationalComponent,
    EmployerDashboardComponent,
    ChartComponent,
    LeavepolicyComponent,
    AllotmentComponent,
    CreditReqComponent,
    ShiftTableComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DropdownModule,
    CreateJobModule,
    FormsModule,
    ReactiveFormsModule,
    RadioButtonModule,
    BrowserAnimationsModule,
    ButtonModule,
    InputTextModule,
    ProgressBarModule,
    InputTextareaModule,
    CardModule,
    TabViewModule,
    TableModule,
    AccordionModule,
    DialogModule,
    FileUploadModule,
    HttpClientModule,
    MultiSelectModule,
    PaginatorModule,
    CheckboxModule,
    CalendarModule,
    InputSwitchModule,
    SidebarModule,
    ChartModule,
    TooltipModule,
    TabMenuModule,
    OverlayPanelModule,
    SharedModule,
    StepsModule,
    DragDropModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
