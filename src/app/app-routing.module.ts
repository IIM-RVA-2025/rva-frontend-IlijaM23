import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BioskopComponent } from './main/bioskop/bioskop.component';
import { FilmComponent } from './main/film/film.component';
import { RezervacijaComponent } from './main/rezervacija/rezervacija.component';
import { SalaComponent } from './main/sala/sala.component';
import { HomeComponent } from './utility/home/home.component';
import { AboutComponent } from './utility/about/about.component';
import { AuthorComponent } from './utility/author/author.component';

const routes: Routes = [
{path: 'bioskop', component: BioskopComponent},
{path: 'rezervacija', component: RezervacijaComponent},
{path: 'film', component: FilmComponent},
{path: 'sala', component: SalaComponent},
{path: 'home', component: HomeComponent},
{path: 'about', component: AboutComponent},
{path: 'author', component: AuthorComponent},
{path: '', component: HomeComponent, pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }