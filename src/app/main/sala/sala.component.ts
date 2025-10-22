import { Bioskop } from './../../models/bioskop';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Sala } from 'src/app/models/sala';
import { Subscription } from 'rxjs';
import { SalaService } from 'src/app/services/sala.service';
import { SalaDialogComponent } from 'src/app/dialogs/sala-dialog/sala-dialog.component';

@Component({
  selector: 'app-sala',
  templateUrl: './sala.component.html',
  styleUrls: ['./sala.component.css']
})
export class SalaComponent implements OnChanges {
  displayedColumns = ['id', 'kapacitet', 'broj_redova', 'bioskop', 'actions'];
  dataSource!:MatTableDataSource<Sala>;
  subsription!:Subscription;
  
  @Input() childSelectedBioskop!:Bioskop;
  constructor(private service:SalaService, public dialog:MatDialog){}

  ngOnChanges(changes: SimpleChanges): void {
      this.loadData();
  }

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

  public loadData() {
    this.subsription = this.service.getSalaByBioskop(this.childSelectedBioskop.id).subscribe(
      data => {
        this.dataSource = new MatTableDataSource(data);
        console.log(data)
      }
    ),
    (error:Error) => {
      console.log(error.name + ' ' + error.message);
    }
  }

  public openDialog(flag:number, id?:number, kapacitet?:number, broj_redova?:number, bioskop?:Bioskop) {
      const dialogRef = this.dialog.open(SalaDialogComponent, {data : { id, kapacitet, broj_redova, bioskop}});
        dialogRef.componentInstance.flag = flag;
        dialogRef.componentInstance.data.bioskop = this.childSelectedBioskop;
        dialogRef.afterClosed().subscribe(
          (result) => {
            if(result==1) {
              this.loadData();
            }
          }
        )
  }


}
