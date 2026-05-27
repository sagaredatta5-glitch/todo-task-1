import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarserviceService } from '../../service/snackbarservice.service';

@Component({
  selector: 'app-todo-dashbord',
  templateUrl: './todo-dashbord.component.html',
  styleUrls: ['./todo-dashbord.component.scss']
})
export class TodoDashbordComponent implements OnInit {

  editobj!:Itodo

  todoArr:Array<Itodo> = [
    {
      todoItem: 'Angular',
      todoId : '12'
    },
    {
      todoItem: 'Javascript',
      todoId : '13'
    },
    {
      todoItem: 'Typescript',
      todoId : '14'
    },
    {
      todoItem: 'Node',
      todoId : '15'
    }
  ]


  constructor(private _snackbar:SnackbarserviceService) { }

  ngOnInit(): void {
  }

  onAddtodo(todo:Itodo){
this.todoArr.push(todo)
this._snackbar.opensnackbar(`Todo Added Successfullty`)
  }

  onRemove(id:string){
let getindex = this.todoArr.findIndex(t=>(t.todoId===id))
this.todoArr.splice(getindex,1)
this._snackbar.opensnackbar(`Todo Removed Successfullty`)

  }

  onedittodo(todo:Itodo){
this.editobj=todo
  }

  onupdatetodo(todo:Itodo){
    let gettodo = this.todoArr.findIndex(t=>(t.todoId===todo.todoId))

    this.todoArr[gettodo]=todo
this._snackbar.opensnackbar(`Todo Updated Successfullty`)

  }

}
