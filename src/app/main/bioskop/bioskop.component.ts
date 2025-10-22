import { MatTableDataSource } from '@angular/material/table';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Bioskop } from 'src/app/models/bioskop';
import { Subscription } from 'rxjs';
import { BioskopService } from 'src/app/services/bioskop.service';
import { MatDialog } from '@angular/material/dialog';
import { BioskopDialogComponent } from 'src/app/dialogs/bioskop-dialog/bioskop-dialog.component';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-bioskop',
  templateUrl: './bioskop.component.html',
  styleUrls: ['./bioskop.component.css']
})
export class BioskopComponent implements OnInit, OnDestroy{

  displayedColumns = ['id', 'naziv', 'adresa', 'actions'];
  dataSource!:MatTableDataSource<Bioskop>;
  subsription!:Subscription;
  parentSelectedBioskop!:Bioskop;

  @ViewChild(MatSort, {static:false}) sort!:MatSort;
  @ViewChild(MatPaginator, {static:false}) paginator!:MatPaginator;
  constructor(private service:BioskopService, public dialog:MatDialog){}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

  public selectedRow(row:Bioskop){
    this.parentSelectedBioskop = row;
  }

  public loadData() {
    this.subsription = this.service.getAllBioskops().subscribe(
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

  public openDialog(flag:number, id?:number, naziv?:string, adresa?: string) {
    const dialogRef = this.dialog.open(BioskopDialogComponent, { data: {id, naziv, adresa }});
    dialogRef.componentInstance.flag = flag;
    dialogRef.afterClosed().subscribe(
      (result) => {
        (result == 1)
          this.loadData();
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
