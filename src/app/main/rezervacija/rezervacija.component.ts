import { Film } from './../../models/film';
import { Sala } from './../../models/sala';
import { RezervacijaDialogComponent } from './../../dialogs/rezervacija-dialog/rezervacija-dialog.component';
import { MatTableDataSource } from '@angular/material/table';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { RezervacijaService } from 'src/app/services/rezervacija.service';
import { Rezervacija } from 'src/app/models/rezervacija';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';


@Component({
  selector: 'app-rezervacija',
  templateUrl: './rezervacija.component.html',
  styleUrls: ['./rezervacija.component.css']
})
export class RezervacijaComponent implements OnInit, OnDestroy {
  displayedColumns = ['id', 'broj_osoba', 'cena_karte', 'datum', 'placeno', 'film', 'sala', 'actions'];
  dataSource!:MatTableDataSource<Rezervacija>;
  subsription!:Subscription;

  @ViewChild(MatSort, {static:false}) sort!:MatSort;
  @ViewChild(MatPaginator, {static:false}) paginator!:MatPaginator;
  constructor(private service:RezervacijaService, public dialog:MatDialog){}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

  public loadData() {
    this.subsription = this.service.getAllRezervacijas().subscribe(
      (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      }
    ),
    (error:Error) => {
      console.log(error.name + ' ' + error.message);
    }
  }
  public openDialog(flag:number, id?:number,broj_osoba?:number, cena_karte?:number, datum?:Date, placeno?:boolean,film?:Film, sala?:Sala) {
      const dialogRef = this.dialog.open(RezervacijaDialogComponent, {data : { id, broj_osoba, cena_karte, datum, placeno, film, sala}});
        dialogRef.componentInstance.flag = flag;
        dialogRef.afterClosed().subscribe(
          (result) => {
            if(result==1) {
              this.loadData();
            }
          }
        )
  }
  public applyFilter(filter:any) {
    filter = filter.target.value;
    filter = filter.trim();
    filter = filter.toLocaleLowerCase();
    this.dataSource.filter = filter;
  }

}
