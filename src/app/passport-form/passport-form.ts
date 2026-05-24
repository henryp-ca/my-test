import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DatePickerModule } from 'primeng/datepicker';
import { DividerModule } from 'primeng/divider';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';

export interface LabelValue {
  label: string;
  value: string;
}

@Component({
  selector: 'app-passport-form',
  imports: [
    ReactiveFormsModule,
    NgClass,
    InputTextModule,
    RadioButtonModule,
    SelectModule,
    CheckboxModule,
    DatePickerModule,
    InputMaskModule,
    ButtonModule,
    DividerModule,
  ],
  templateUrl: './passport-form.html',
  styleUrl: './passport-form.scss',
})
export class PassportFormComponent {
  private fb = inject(FormBuilder);

  readonly sexOptions: LabelValue[] = [
    { label: 'F  Female', value: 'F' },
    { label: 'M  Male', value: 'M' },
    { label: 'X  Another gender', value: 'X' },
  ];

  readonly eyeColours: LabelValue[] = [
    { label: 'Black', value: 'Black' },
    { label: 'Brown', value: 'Brown' },
    { label: 'Blue', value: 'Blue' },
    { label: 'Green', value: 'Green' },
    { label: 'Hazel', value: 'Hazel' },
    { label: 'Grey', value: 'Grey' },
  ];

  readonly provinces: LabelValue[] = [
    { label: 'AB', value: 'AB' },
    { label: 'BC', value: 'BC' },
    { label: 'MB', value: 'MB' },
    { label: 'NB', value: 'NB' },
    { label: 'NL', value: 'NL' },
    { label: 'NS', value: 'NS' },
    { label: 'NT', value: 'NT' },
    { label: 'NU', value: 'NU' },
    { label: 'ON', value: 'ON' },
    { label: 'PE', value: 'PE' },
    { label: 'QC', value: 'QC' },
    { label: 'SK', value: 'SK' },
    { label: 'YT', value: 'YT' },
  ];

  readonly countries: LabelValue[] = [
    { label: 'Canada', value: 'CA' },
    { label: 'China', value: 'CN' },
    { label: 'United States', value: 'US' },
    { label: 'United Kingdom', value: 'GB' },
    { label: 'France', value: 'FR' },
    { label: 'Germany', value: 'DE' },
    { label: 'Australia', value: 'AU' },
    { label: 'India', value: 'IN' },
    { label: 'Other', value: 'Other' },
  ];

  readonly heightUnits: LabelValue[] = [
    { label: 'CM', value: 'cm' },
    { label: 'IN', value: 'in' },
  ];

  form = this.fb.group({
    // Section 1: Personal Information
    surname: ['', [Validators.required, Validators.maxLength(50)]],
    givenNames: ['', [Validators.required, Validators.maxLength(100)]],
    formerSurnames: ['', [Validators.maxLength(100)]],
    parentSurname: ['', [Validators.maxLength(50)]],
    birthCity: ['', [Validators.required, Validators.maxLength(50)]],
    birthCountry: [null as LabelValue | null, [Validators.required]],
    birthProvince: [''],
    dateOfBirth: [null as Date | null, [Validators.required]],
    sex: ['', [Validators.required]],
    eyeColour: [null as LabelValue | null, [Validators.required]],
    height: ['', [Validators.required, Validators.maxLength(6)]],
    heightUnit: [this.heightUnits[0] as LabelValue | null],
    // Current home address
    addressNumber: ['', [Validators.required]],
    addressStreet: ['', [Validators.required]],
    addressApt: [''],
    addressCity: ['', [Validators.required]],
    addressProvince: [null as LabelValue | null, [Validators.required]],
    addressPostal: ['', [Validators.required]],
    // Mailing address (optional)
    mailingNumber: [''],
    mailingStreet: [''],
    mailingApt: [''],
    mailingCity: [''],
    mailingProvince: [null as LabelValue | null],
    mailingPostal: [''],
    // Contact
    email: ['', [Validators.email]],
    phonePrimary: ['', [Validators.required]],
    phoneOther: [''],
    // Declaration
    declaration: [false, [Validators.requiredTrue]],
    signatureDate: [null as Date | null, [Validators.required]],
    signedAtCity: ['', [Validators.required]],
    signedAtProvince: [null as LabelValue | null, [Validators.required]],
    // Section 2: Passport
    passportNumber: ['', [Validators.required, Validators.maxLength(20)]],
    passportIssueDate: [null as Date | null, [Validators.required]],
    passportExpiryDate: [null as Date | null, [Validators.required]],
    returnPassport: ['return'],
    // Section 3: Validity
    validity: ['10', [Validators.required]],
  });

  // Signal-based reactive form value
  formValue = toSignal(this.form.valueChanges, { initialValue: this.form.value });

  isFormValid = computed(() => {
    this.formValue(); // track dependency
    return this.form.valid;
  });

  submitted = signal(false);

  isInvalid(controlName: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.valid) {
      console.log('Passport form submitted:', this.form.value);
    } else {
      this.form.markAllAsTouched();
    }
  }

  onReset(): void {
    this.submitted.set(false);
    this.form.reset({
      heightUnit: this.heightUnits[0],
      returnPassport: 'return',
      validity: '10',
    });
  }
}
