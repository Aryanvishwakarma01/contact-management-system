import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ContactService } from '../../contact-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './add-contact.html',
  styleUrl: './add-contact.css',
})
export class AddContact {

  constructor(
    private contactService: ContactService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  contactForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl('')
  });

  currentUser: any;
  isEditMode: boolean = false;
  contactId: any;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.contactId = id;

      this.contactService.getCurrentUser(id).subscribe((data) => {
        this.currentUser = data;

        this.contactForm.patchValue(this.currentUser);
      });
    }
  }

  // ✅ Single method for both add & update
  onSubmit() {
    if (this.isEditMode) {
      this.contactService
        .updateContact(this.contactId, this.contactForm.value)
        .subscribe(() => {
          alert('Contact Updated');
          this.router.navigate(['/all-contacts']);
        });
    } else {
      this.contactService
        .addContact(this.contactForm.value)
        .subscribe(() => {
          alert('Contact Added');
          this.router.navigate(['/all-contacts']);
        });
    }
  }
}