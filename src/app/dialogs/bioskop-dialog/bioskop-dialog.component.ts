import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Bioskop } from 'src/app/models/bioskop';
import { BioskopService } from 'src/app/services/bioskop.service';

@Component({
  selector: 'app-bioskop-dialog',
  templateUrl: './bioskop-dialog.component.html',
  styleUrls: ['./bioskop-dialog.component.css']
})
export class BioskopDialogComponent {
  flag!:number;

  constructor(
    public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<Bioskop>,
    @Inject (MAT_DIALOG_DATA) public data: Bioskop,
    public service: BioskopService
  ) {  }

  public add() {
    this.service.createBioskop(this.data).subscribe(
      (data) => {
        this.snackBar.open(`Bioskop sa nazivom ${data.naziv} je uspešno dodat`, "U redu", {duration: 3500});
      }
    ),
    (error: Error) => {
        console.log(error.name + ' ' + error.message);
        this.snackBar.open(`Neuspešno dodavanje!`, "Zatvori", {duration: 3500});
    }
  }

  public update() {
    this.service.updateBioskop(this.data).subscribe(
      (data) => {
        this.snackBar.open(`Bioskop sa id ${data.id} je uspešno ažuriran`, "U redu", {duration: 3500});
      }
    ),
    (error: Error) => {
      console.log(error.name + ' ' + error.message);
      this.snackBar.open(`Neuspešno ažuriranje!`, "Zatvori", {duration: 3500});
    }
  }

  public delete() {
    this.service.deleteBioskop(this.data.id).subscribe(
      (data) => {
        this.snackBar.open(`Bioskop je uspešno obrisan`, "U redu", {duration: 3500});
      }
    ),
    (error: Error) => {
      console.log(error.name + ' ' + error.message);
      this.snackBar.open(`Neuspešno brisanje!`, "Zatvori", {duration: 3500});
    }
  }

  public cancel() {
    this.dialogRef.close();
    this.snackBar.open(`Odustali ste od izmene!`, "Zatvori", {duration: 3500});
  }
}