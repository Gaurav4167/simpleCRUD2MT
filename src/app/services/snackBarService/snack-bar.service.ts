import { validateHorizontalPosition } from '@angular/cdk/overlay';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private _snackbar: MatSnackBar) { }
  snackBar(msg: string): void {
    this._snackbar.open(msg, 'Close', {
      verticalPosition: 'top',
      horizontalPosition: 'left',
      duration: 3000
    })
  }
}
