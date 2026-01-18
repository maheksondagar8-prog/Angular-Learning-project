import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  private worker: Worker;

  constructor() {
    this.worker = new Worker(
      new URL('../workers/attendance.worker', import.meta.url)
    );

    this.worker.onmessage = ({ data }) => {
      console.log('Worker response:', data);
    };
  }

  calculateTotal(numbers: number[]): Promise<number> {
    return new Promise((resolve) => {
      this.worker.onmessage = ({ data }) => resolve(data);
      this.worker.postMessage(numbers);
    });
  }

  terminate() {
    this.worker.terminate();
  }
}
