import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PlacementModuleComponent } from './placement-module/placement-module.component';
import { MyJobComponent } from './my-job/my-job.component';
import { PlacementDashboardComponent } from './placement-dashboard/placement-dashboard.component';
import { PlacementJobseekerComponent } from './placement-jobseeker/placement-jobseeker.component';
import { PlacementHiringComponent } from './placement-hiring/placement-hiring.component';
import { JobDescriptionComponent } from './job-description/job-description.component';
import { ProfileComponent } from './profile/profile.component';
import { Dashboard2Component } from './dashboard2/dashboard2.component';
import { JobApplicantComponent } from './job-applicant/job-applicant.component';
import { EducationalComponent } from './educational/educational.component';
import { EmployerDashboardComponent } from './employer-dashboard/employer-dashboard.component';
import { ChartComponent } from './chart/chart.component';
import { LeavepolicyComponent } from './leavepolicy/leavepolicy.component';
import { ShiftTableComponent } from './shift-table/shift-table.component';

const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },

  { path: 'my-job', component: MyJobComponent },

  { path: 'placement-module', component: PlacementModuleComponent },

  { path: 'placement-dashboard', component: PlacementDashboardComponent },

  { path: 'placement-jobseeker', component: PlacementJobseekerComponent },

  { path: 'placement-hiring', component: PlacementHiringComponent },

  { path: 'dashboard2', component: Dashboard2Component },

  { path: 'job-description', component: JobDescriptionComponent },

  { path: 'profile', component: ProfileComponent },

  { path: 'job-applicant', component: JobApplicantComponent },

  { path: 'educational', component: EducationalComponent },

  { path: 'employer-dashboard', component: EmployerDashboardComponent },

  { path: 'chart', component: ChartComponent },

  { path: 'leavepolicy', component: LeavepolicyComponent },

  { path: 'shift-table', component: ShiftTableComponent },

  {
    path: 'createJob',
    loadChildren: () =>
      import('./create-job/create-job.module').then((m) => m.CreateJobModule),
  },

  {
    path: 'shared',
    loadChildren: () =>
      import('./shared/shared.module').then((m) => m.SharedModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
