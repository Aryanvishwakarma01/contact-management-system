import { Component } from '@angular/core';
import { ContactService } from '../../contact-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-contacts',
  imports: [CommonModule],
  templateUrl: './all-contacts.html',
  styleUrl: './all-contacts.css',
})
export class AllContacts {
  contacts: any[] = []

  constructor(private contactService: ContactService){

  }

  ngOnInit(){
    this.contactService.getContacts().subscribe((data:any)=> {
      this.contacts = data;
      console.log("Don't worry json-server is working: ",data);
      
    });
  }
}
