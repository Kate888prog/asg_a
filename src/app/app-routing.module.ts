import { NgModule } from '@angular/core';
import { Routes, RouterModule, provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';


import { Example33Component } from './examples/example33.component';


const routes: Routes = [

  { path: 'example33', component: Example33Component },

  { path: '', redirectTo: '/example34', pathMatch: 'full' },
  { path: '**', redirectTo: '/example34', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true }), TranslateModule],
  exports: [RouterModule, TranslateModule],
  providers: [provideRouter(routes)],
})
export class AppRoutingRoutingModule { }
