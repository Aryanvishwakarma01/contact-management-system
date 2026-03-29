import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface ContactType {
  name: string,
  phone:number,
  email:string
};

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  apiUrl = 'http://localhost:3000/contacts'
  constructor(private contacts: HttpClient){}

  getContacts(){
   return this.contacts.get(this.apiUrl);
  }

  addContact(contact: any){
    return this.contacts.post(this.apiUrl, contact)
  }

  deleteContact(id: any){
    return this.contacts.delete(this.apiUrl + '/' + id)
  }

  updateContact(id: any, updatedData: any){
    return this.contacts.put(this.apiUrl + '/' + id, updatedData)
  }

  getCurrentUser(id: any){
    return this.contacts.get(this.apiUrl + '/'+ id)
  }
}
