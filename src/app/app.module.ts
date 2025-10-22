import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BioskopComponent } from './main/bioskop/bioskop.component';
import { FilmComponent } from './main/film/film.component';
import { SalaComponent } from './main/sala/sala.component';
import { RezervacijaComponent } from './main/rezervacija/rezervacija.component';
import { AboutComponent } from './utility/about/about.component';
import { AuthorComponent } from './utility/author/author.component';
import { HomeComponent } from './utility/home/home.component';
import { HttpClientModule } from '@angular/common/http';
import { BioskopDialogComponent } from './dialogs/bioskop-dialog/bioskop-dialog.component';
import { SalaDialogComponent } from './dialogs/sala-dialog/sala-dialog.component';
import { FilmDialogComponent } from './dialogs/film-dialog/film-dialog.component';
import { RezervacijaDialogComponent } from './dialogs/rezervacija-dialog/rezervacija-dialog.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';

@NgModule({
  declarations: [
    AppComponent,
    BioskopComponent,
    FilmComponent,
    SalaComponent,
    RezervacijaComponent,
    AboutComponent,
    AuthorComponent,
    HomeComponent,
    BioskopDialogComponent,
    SalaDialogComponent,
    FilmDialogComponent,
    RezervacijaDialogComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSidenavModule,
    MatExpansionModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatTableModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatSelectModule,
    MatSortModule,
    MatPaginatorModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
