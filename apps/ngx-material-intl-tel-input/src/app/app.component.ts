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
  mobileNumber = new FormControl('', [Validators.required]);
  initialMobileNumber = ''; //'+93 70 123 1234'; // '+44 7400 112345';

  ngOnInit(): void {
    this.createParticipantForm = new FormGroup({
      mobileNumber: this.mobileNumber
    });

    setTimeout(() => {
      console.log('Setting mobile number...');
      this.createParticipantForm
        ?.get('mobileNumber')
        ?.setValue('+1 201-555-1231');
    }, 3000); //
  }
}
