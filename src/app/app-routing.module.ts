import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member-form/member-form.component';
import { ToolsComponent } from './tools/tools.component';
import { ArticleComponent } from './article/article.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EventComponent } from './event/event.component';
import { LoginComponent } from './login/login.component';
//this file is used to define the routes of the application, it will be used to navigate between different components
const routes: Routes = [{
  path: 'create',
  component: MemberFormComponent
},
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'member',
    component: MemberComponent
  },
  {
    path: ':id/edit',  //this means that the user can edit a member by passing the id of the member in the url, for example: http://localhost:4200/edit/1
    component: MemberFormComponent
  },
  {
    path: 'tools',
    component: ToolsComponent
  },
  {
    path: 'articles',
    component: ArticleComponent
  },
  {
    path: 'events',
    component: EventComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: '**',  //this means not found (n'importe quel path), if the user tries to access a route that is not defined, it will redirect to the home page
    component: MemberComponent //l composant eli bch nemchilo
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
