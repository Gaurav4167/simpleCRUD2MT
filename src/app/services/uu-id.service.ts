import { Injectable } from '@angular/core';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class UuIdService {

  constructor() { }

  fetchId(){
    return crypto.randomUUID()
  }
}
