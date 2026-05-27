import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {

  isinEditMode:boolean=false

  @ViewChild('todoform') todoform!:NgForm

  @Output() emitaddtodo:EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitupdate:EventEmitter<Itodo> = new EventEmitter<Itodo>()


  @Input() geteditobj!:Itodo

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {

    if(changes['geteditobj'].currentValue){
      this.todoform.form.patchValue(this.geteditobj),
      this.isinEditMode=true
    }
  }

  ngOnInit(): void {
  }

  ontodoAdd(){
 if(this.todoform.valid){
  let todoobj:Itodo={
    ...this.todoform.value,
    todoId:Date.now().toString()
  }

  this.emitaddtodo.emit(todoobj)
  this.todoform.reset()
 }
  }

  onupdate(){
    if(this.todoform.valid){
      let newtodo:Itodo={
        ...this.todoform.value,
        todoId:this.geteditobj.todoId
      }
      this.emitupdate.emit(newtodo)
      this.todoform.reset()
      this.isinEditMode=false
    }
  }

}
