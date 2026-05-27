import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetcinformationComponent } from '../getcinformation/getcinformation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {


@Input() gettodoArr!:Array<Itodo>

@Output() emitremove : EventEmitter<string> = new EventEmitter<string>()
@Output() emitedit : EventEmitter<Itodo> = new EventEmitter<Itodo>()


  constructor(private _matdilog:MatDialog) { }

  ngOnInit(): void {
  }


trackby(index:number,todo:Itodo){
  return todo.todoId
}

onremove(todoid:string){

  let config = new MatDialogConfig()
  config.width='400px',
  config.data=`Are You sure Remove data ${todoid}`,
  config.disableClose=true
let matconfig=this._matdilog.open(GetcinformationComponent,config)
  matconfig.afterClosed().subscribe(isconform=>{
    if(isconform){
  this.emitremove.emit(todoid)

    }
  })
}


onedit(etodo:Itodo){
this.emitedit.emit(etodo)
}

}
