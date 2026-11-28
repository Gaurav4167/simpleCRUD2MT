import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoComponent } from './features/todo/todo.component';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatSnackBarModule} from '@angular/material/snack-bar';
import { StudentComponent } from './features/student/student.component';
import { PostComponent } from './features/post/post.component';
import { ProductComponent } from './features/product/product.component';
import { MovieComponent } from './features/movie/movie.component'

@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    StudentComponent,
    PostComponent,
    ProductComponent,
    MovieComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
