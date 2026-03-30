import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgxMaterialIntlTelInputComponent } from 'ngx-material-intl-tel-input';

@Component({
  standalone: true,
  imports: [NgxMaterialIntlTelInputComponent, RouterModule],
  selector: 'ngx-material-intl-tel-input-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.Default
})
export class AppComponent implements OnInit {
  title = 'ngx-material-intl-tel-input';
  createParticipantForm: FormGroup | undefined;
  newMobileNumber = new FormControl(null, [Validators.required]);
  mobileNumber = new FormControl('', [Validators.required]);
  // initialMobileNumber = ''; //'+93 70 123 1234'; // '+44 7400 112345';
  numbers = ['+1 202-555-0123', '+44 20 7123 4567', '+33 1 94 24 99 99', '+49 30 901820', '+61 2 9123 4567', '+81 3 1234 5678', '+55 11 91234-5678', '+91 11 2345 6789', '+52 55 1234 5678'];
  index = 0;

  ngOnInit(): void {
    this.createParticipantForm = new FormGroup({
      newMobileNumber: this.newMobileNumber,
      mobileNumber: this.mobileNumber
    });

    setTimeout(() => {
      console.log('Setting mobileNumber...');
      this.createParticipantForm
        ?.get('mobileNumber')
        ?.setValue('+1 202-555-1234');
        console.log('Set mobileNumber: ', this.createParticipantForm?.get('mobileNumber')?.value);
        // this.initialMobileNumber = this.createParticipantForm?.get('mobileNumber')?.value;
        // console.log('Set initialMobileNumber: ', this.initialMobileNumber);
    }, 0); //
  }

  setRandomNumber() {
    if (this.index >= this.numbers.length) {
      this.index = 0;
    }
    this.createParticipantForm
        ?.get('mobileNumber')
        ?.setValue(this.numbers[this.index++]);
        console.log('Set mobileNumber: ', this.createParticipantForm?.get('mobileNumber')?.value);
  }
}
