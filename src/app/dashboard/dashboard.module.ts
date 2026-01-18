import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardComponent } from './dashboard.component';
import {InputTextModule} from 'primeng/inputtext';
import {InputTextareaModule} from 'primeng/inputtextarea';
import { RadioButtonModule } from 'primeng/radiobutton';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ButtonModule } from 'primeng/button';
import {ProgressBarModule} from 'primeng/progressbar';
import { FormsModule } from '@angular/forms';
import {TableModule} from 'primeng/table';
import { TabViewModule } from 'primeng/tabview';
import {AccordionModule} from 'primeng/accordion';
import { DialogModule } from 'primeng/dialog';
import {FileUploadModule} from 'primeng/fileupload';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    InputTextModule,
    InputTextareaModule,
    RadioButtonModule,
    BrowserModule,
    BrowserAnimationsModule,
    ButtonModule,
    ProgressBarModule,
    FormsModule,
    TableModule,
    TabViewModule,
    AccordionModule,
    DialogModule,
    FileUploadModule

  ],
  exports:[]
})
export class DashboardModule { }
