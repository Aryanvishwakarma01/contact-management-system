import { Component } from '@angular/core';
import { ContactService } from '../../contact-service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-all-contacts',
  imports: [CommonModule],
  templateUrl: './all-contacts.html',
  styleUrl: './all-contacts.css',
})
export class AllContacts {
  contacts: any[] = []

  constructor(private contactService: ContactService, private cdr: ChangeDetectorRef, private router: Router){}
  

  ngOnInit(){
    this.loadContacts()
  }
  
  loadContacts(){
    this.contactService.getContacts().subscribe((data:any)=> {
      this.contacts = data;
      console.log("Don't worry json-server is working: ",data);
      this.cdr.detectChanges()
    });
  }

  deleteContact(contactId: any){
    this.contactService.deleteContact(contactId).subscribe(()=>{
      alert('Contact Deleted')
      this.loadContacts()
    })
  }

  updateContact(contact: any){
    this.router.navigate(['/add-contact',contact.id])
  }
    
}
