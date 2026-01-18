import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateJobComponent } from './create-job.component';
import { ActivejobComponent } from './Components/activejob/activejob.component';
import { HoldjobComponent } from './Components/holdjob/holdjob.component';
import { InactivejobComponent } from './Components/inactivejob/inactivejob.component';

const routes: Routes = [
  { path: 'CreateJob', component: CreateJobComponent,

    children: [
      {
        path:'activejob',
        component: ActivejobComponent
      },
      {
        path:'holdjob',
        component: HoldjobComponent
      },
      {
        path:'Inactivejob',
        component: InactivejobComponent
      }
    ]

  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CreateJobRoutingModule { }
