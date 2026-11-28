import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SnackBarService } from 'src/app/services/snackBarService/snack-bar.service';
import { UuIdService } from 'src/app/services/uu-id.service';
import { todoArr } from 'src/const/todoData';
import { Itodo } from 'src/models/todo.model';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  isInEditMode: boolean = false
  edit_id !: string
  @ViewChild('todoItemRef') todoItemRef !: ElementRef<HTMLInputElement>
  @ViewChild('isCompletedRef') isCompletedRef !: ElementRef<HTMLInputElement>
  constructor(private _uuid: UuIdService, private _snackBar : SnackBarService) { }

  todos: = todoArr Itodo[]

  ngOnInit(): void {

  }

  addNewTodo() {
    let newTodo: Itodo = {
      id: this._uuid.fetchId(),
      todoItem: this.todoItemRef.nativeElement.value,
      isCompleted: this.isCompletedRef.nativeElement.value === 'yes' ? true : false
    }
    this.todos.unshift(newTodo)
    this.todoItemRef.nativeElement.value = ''
    this.isCompletedRef.nativeElement.value = ''
    this._snackBar.snackBar("Todo  Added Successfully!!")
  }
  onEditTodo(todo: Itodo) {
    this.isInEditMode = true
    this.todoItemRef.nativeElement.value = todo.todoItem
    this.isCompletedRef.nativeElement.value = todo.isCompleted ? 'yes' : 'no'
    this.edit_id = todo.id
  }

  onUpdateTodo() {
    let updatedtodo: Itodo = {
      id: this.edit_id,
      todoItem: this.todoItemRef.nativeElement.value,
      isCompleted: this.isCompletedRef.nativeElement.value === 'yes' ? true : false
    }

    let getIndex = this.todos.findIndex(ele => ele.id === this.edit_id)
    this.todos[getIndex] = updatedtodo


    this.edit_id = ''
    this.isInEditMode = false
    this.todoItemRef.nativeElement.value = ''
    this.isCompletedRef.nativeElement.value = ''
    this._snackBar.snackBar("Todo  Updated Successfully!!")
  }

  onDeleteTodo(id: string) {
    let confirmation = confirm("Are You sure, You want to delete this todo!")
    if (confirmation) {
      let getIndex = this.todos.findIndex(ele => ele.id === id)
      this.todos.splice(getIndex, 1)
      this._snackBar.snackBar("Todo  Deleted Successfully!!")
    }
  }

}
