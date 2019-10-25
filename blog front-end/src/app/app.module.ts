import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule} from '@angular/router';
import { HttpClientModule,HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; 
import { ReactiveFormsModule } from '@angular/forms';


import { AppComponent } from './app.component';
import { WebComponent } from './web/web.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { UsersComponent } from './User/users/users.component';
import { AdduserComponent } from './User/adduser/adduser.component';
import { DeluserComponent } from './User/deluser/deluser.component';
import { EdituserComponent } from './User/edituser/edituser.component';
import { UserbyidComponent } from './User/userbyid/userbyid.component';
import { CategoryComponent } from './Categories/category/category.component';
import { AddcategoryComponent } from './Categories/addcategory/addcategory.component';
import { DelcategoryComponent } from './Categories/delcategory/delcategory.component';
import { EditcategoryComponent } from './Categories/editcategory/editcategory.component';
import { CategorybyidComponent } from './Categories/categorybyid/categorybyid.component';
import { LogoutComponent } from './logout/logout.component';
import { BlogsComponent } from './Blog/blogs/blogs.component';
import { AddblogComponent } from './Blog/addblog/addblog.component';
import { DelblogComponent } from './Blog/delblog/delblog.component';
import { EditblogComponent } from './Blog/editblog/editblog.component';
import { BlogbyidComponent } from './Blog/blogbyid/blogbyid.component';
import { BlogDetailComponent } from './blog-detail/blog-detail.component';
import { BlogbycatComponent } from './blogbycat/blogbycat.component';

@NgModule({
  declarations: [
    AppComponent,
    WebComponent,
    AdminloginComponent,
    UsersComponent,
    AdduserComponent,
    DeluserComponent,
    EdituserComponent,
    UserbyidComponent,
    CategoryComponent,
    AddcategoryComponent,
    DelcategoryComponent,
    EditcategoryComponent,
    CategorybyidComponent,
    LogoutComponent,
    BlogsComponent,
    AddblogComponent,
    DelblogComponent,
    EditblogComponent,
    BlogbyidComponent,
    BlogDetailComponent,
    BlogbycatComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot([
      
      {
        path: '',
        component: WebComponent
       },
       {
        path: 'web',
        component: WebComponent
       },
       {
        path: 'adminlogin',
        component: AdminloginComponent
       },
       {
        path: 'users',
        component: UsersComponent
       },
       {
        path: 'adduser',
        component: AdduserComponent
       },
       {
        path: 'deluser',
        component: DeluserComponent
       },
       {
        path: 'edituser',
        component: EdituserComponent
       },
       {
        path: 'userbyid',
        component: UserbyidComponent
       },
       {
        path: 'category',
        component: CategoryComponent
       },
       {
        path: 'addcategory',
        component: AddcategoryComponent
       },
       {
        path: 'delcategory',
        component: DelcategoryComponent
       },
       {
        path: 'viewcategory',
        component: CategorybyidComponent
       },
       {
        path: 'editcategory',
        component: EditcategoryComponent
       },
       {
        path: 'logout',
        component: LogoutComponent
       },
       {
        path: 'blogs',
        component: BlogsComponent
       },
       {
        path: 'addblog',
        component: AddblogComponent
       },
       {
        path: 'editblog',
        component: EditblogComponent
       },
       {
        path: 'delblog',
        component: DelblogComponent
       },
       {
        path: 'viewblog',
        component: BlogbyidComponent
       },
       {
        path: 'BlogDetail/:id',
        component: BlogDetailComponent
       },
       {
        path: 'blogbycat/:cate',
        component: BlogbycatComponent
       }
       
       
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
