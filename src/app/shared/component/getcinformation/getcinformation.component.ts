import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getcinformation',
  templateUrl: './getcinformation.component.html',
  styleUrls: ['./getcinformation.component.scss']
})
export class GetcinformationComponent implements OnInit {
getdata:string
  constructor(private _matdilog:MatDialogRef<GetcinformationComponent>,
    @Inject(MAT_DIALOG_DATA) msg :string
  ) { this.getdata=msg}
  

  ngOnInit(): void {
  }

  onclick(flag:boolean){
this._matdilog.close(flag)
  }

}
