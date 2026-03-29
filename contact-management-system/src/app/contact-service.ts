import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContactService {

  constructor(private contacts: HttpClient){}

  getContacts(){
   return this.contacts.get('https://crispy-engine-5g476ggq76q637765-3000.app.github.dev/contacts');
  }
}
