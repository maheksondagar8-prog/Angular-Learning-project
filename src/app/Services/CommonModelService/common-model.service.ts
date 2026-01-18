import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonModelService {

  CommonModelSubject: Subject<any> = new Subject();
  constructor() { }
}
