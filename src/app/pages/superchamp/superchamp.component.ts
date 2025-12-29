import { Component, OnInit } from '@angular/core';
// import { PointsService } from './points.service'; // Assume you have this service

@Component({
  selector: 'app-superchamp',
  templateUrl: './superchamp.component.html',
})
export class SuperchampComponent implements OnInit {
  greyPoints: number = 2200;
  rollingGreyPoints: string[] = ['0', '0', '0', '0', '0'];
  rollingGreenPoints: string[] = ['0', '0', '0', '0', '0'];
  greenPoints: number = 145;
  userName:string = ''

  constructor() {}

  ngOnInit() {
    const data:any = sessionStorage.getItem('userData');
    const userData:any = JSON.parse(data)
    this.userName = userData.ContactName 
    this.startRollingAnimation(this.greyPoints);
    this.startGreenRollingAnimation(this.greenPoints);
    // this.pointsService.getPoints().subscribe(data => {
    //   this.greyPoints = data.greyPoints;
    //   this.greenPoints = data.greenPoints;
    // });
  }

  startRollingAnimation(finalValue: number) {
    const finalDigits = finalValue.toString().padStart(5, '0').split('');
    this.rollingGreyPoints = ['0', '0', '0', '0', '0'];
    // this.rollingGreyPoints = ['0', '0', '0', '0', '0'];

    let currentIndex = 0;
    let cycleCount = 0;
    const maxCycle = 10; // number of cycles before locking digit

    const interval = setInterval(() => {
      // Roll current digit
      this.rollingGreyPoints[currentIndex] = ((+this.rollingGreyPoints[currentIndex] + 1) % 10).toString();

      cycleCount++;

      // After maxCycle rolls, lock the digit to final value and move forward
      if (cycleCount >= maxCycle) {
        this.rollingGreyPoints[currentIndex] = finalDigits[currentIndex];
        currentIndex++;
        cycleCount = 0;
      }

      if (currentIndex >= finalDigits.length) {
        clearInterval(interval); // Stop animation when all digits set
      }
    }, 50);
  }
  startGreenRollingAnimation(finalValue: number) {
    const finalDigits = finalValue.toString().padStart(5, '0').split('');
    this.rollingGreenPoints = ['0', '0', '0', '0', '0'];

    let currentIndex = 0;
    let cycleCount = 0;
    const maxCycle = 10; // number of cycles before locking digit

    const interval = setInterval(() => {
      // Roll current digit
      this.rollingGreenPoints[currentIndex] = ((+this.rollingGreenPoints[currentIndex] + 1) % 10).toString();

      cycleCount++;

      // After maxCycle rolls, lock the digit to final value and move forward
      if (cycleCount >= maxCycle) {
        this.rollingGreenPoints[currentIndex] = finalDigits[currentIndex];
        currentIndex++;
        cycleCount = 0;
      }

      if (currentIndex >= finalDigits.length) {
        clearInterval(interval); // Stop animation when all digits set
      }
    }, 50);
  }



}
