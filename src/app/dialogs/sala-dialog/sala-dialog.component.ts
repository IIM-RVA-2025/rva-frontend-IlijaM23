import { Bioskop } from './../../models/bioskop';
import { BioskopService } from './../../services/bioskop.service';
import { SalaService } from './../../services/sala.service';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Sala } from 'src/app/models/sala';



@Component({
  selector: 'app-sala-dialog',
  templateUrl: './sala-dialog.component.html',
  styleUrls: ['./sala-dialog.component.css']
})
export class SalaDialogComponent implements OnInit {

    flag!:number;
    bioskopi!:Bioskop[];
  
    constructor(
      public snackBar:MatSnackBar,
      public dialogRef:MatDialogRef<Sala>,
      @Inject (MAT_DIALOG_DATA) public data: Sala,
      public service:SalaService,
      public bioskopService:BioskopService
    ) {}
  
    ngOnInit(): void {
      this.bioskopService.getAllBioskops().subscribe(
        (data) => {
          this.bioskopi = data;
        }
      )
    }
  
    public compare(a:any, b:any) {
      return a.id == b.id;
    }
  
    public add() {
      this.service.addSala(this.data).subscribe(
        (data) => {
          this.snackBar.open(`Uspešno dodata sala sa ID: ${data.id}`, `U redu`,
            {duration: 2500});
        }
      ),
      (error:Error) => {
          console.log(error.name + ' ' + error.message);
          this.snackBar.open(`Neuspešno dodavanje`, `U redu`, {duration: 2500});
      }
    }
  
    public update() {
      this.service.updateSala(this.data).subscribe(
        (data) => {
          this.snackBar.open(`Uspešno ažurirana sala sa ID: ${data.id}`, `U redu`,
          {duration: 2500});
        }
      ),
      (error:Error) => {
        console.log(error.name + ' ' + error.message);
        this.snackBar.open(`Neuspešno ažuriranje`, `U redu`, {duration: 2500});
      }
    }
  
    public delete() {
      this.service.deleteSala(this.data.id).subscribe(
        (data) => {
          this.snackBar.open(`Uspešno brisanje`, `U redu`, {duration: 2500});
        }
      ),
      (error:Error) => {
        console.log(error.name + ' ' + error.message);
        this.snackBar.open(`Neuspešno brisanje`, `U redu`, {duration: 2500});
      }
    }
  
    public cancel() {
      this.dialogRef.close();
      this.snackBar.open(`Odustali ste od izmena`, `U redu`, {duration: 2500});
    }
}
