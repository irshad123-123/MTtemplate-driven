import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-sign-up-form',
  templateUrl: './sign-up-form.component.html',
  styleUrls: ['./sign-up-form.component.scss']
})
export class SignUpFormComponent implements OnInit {
  @ViewChild('formRef')formRef ! : NgForm
  constructor() { }

  ngOnInit(): void {
  }

  contact = [
    {
      name : "email",
      id : '123'
    },
    {
      name : 'contact',
      id : '124'
    }
  ]

  onSignUp(){
  let  obj = this.formRef.value
  console.log(obj);
  
  }

}
