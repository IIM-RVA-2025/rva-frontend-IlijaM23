import { RezervacijaService } from './../../services/rezervacija.service';
import { SalaService } from 'src/app/services/sala.service';
import { FilmService } from 'src/app/services/film.service';
import { Film } from './../../models/film';
import { Rezervacija } from './../../models/rezervacija';
import { Sala } from './../../models/sala';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-rezervacija-dialog',
  templateUrl: './rezervacija-dialog.component.html',
  styleUrls: ['./rezervacija-dialog.component.css']
})
export class RezervacijaDialogComponent implements OnInit {
  flag!:number;
  filmovi!:Film[];
  sale!:Sala[];

  constructor(
    public snackBar:MatSnackBar,
    public dialogRef:MatDialogRef<Rezervacija>,
    @Inject (MAT_DIALOG_DATA) public data: Rezervacija,
    public service:RezervacijaService,
    public filmService:FilmService,
    public salaService:SalaService
  ) {}

  ngOnInit(): void {
    this.filmService.getAllFilms().subscribe(
      (data) => {
        this.filmovi = data;
      }
    )
    this.salaService.getAllSalas().subscribe(
      (data) => {
        this.sale = data;
      }
    )
  }

  public compare(a:any, b:any) {
    return a.id == b.id;
  }

  public add() {
    this.service.addRezervacija(this.data).subscribe(
      (data) => {
        this.snackBar.open(`Uspešno dodata rezervacija sa ID: ${data.id}`, `U redu`,
          {duration: 2500});
      }
    ),
    (error:Error) => {
        console.log(error.name + ' ' + error.message);
        this.snackBar.open(`Neuspešno dodavanje`, `U redu`, {duration: 2500});
    }
  }

  public update() {
    this.service.updateRezervacija(this.data).subscribe(
      (data) => {
        this.snackBar.open(`Uspešno ažurirana rezervacija sa ID: ${data.id}`, `U redu`,
        {duration: 2500});
      }
    ),
    (error:Error) => {
      console.log(error.name + ' ' + error.message);
      this.snackBar.open(`Neuspešno ažuriranje`, `U redu`, {duration: 2500});
    }
  }

  public delete() {
    this.service.deleteRezervacija(this.data.id).subscribe(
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
