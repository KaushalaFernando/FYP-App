import { Component, inject, signal } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {ReactiveFormsModule, FormsModule, NgForm, Validators, FormControl, FormGroup} from '@angular/forms';
import { merge } from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import { Auth, AuthErrorCodes, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup, UserCredential } from '@angular/fire/auth';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { response } from 'express';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';



@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, FormsModule, MatFormFieldModule, MatIconModule, CommonModule, MatInputModule, MatButtonModule, MatProgressSpinnerModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  

  authForm! : FormGroup;  

  googleAuthProvider = new GoogleAuthProvider();

  

  isSubmissionInProgress: boolean = false;


  constructor(private router: Router, private auth: Auth, private userService: UserService ) {
    this.initForm();
  }
  
  initForm(){
    this.authForm = new FormGroup({
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    })
  }
  

  updateErrorMessage: string = '';
  email: string = '';
  
  
  isLoginMode: boolean = true;

  onSwitchMode(){
    this.isLoginMode = !this.isLoginMode;
  }

  onSubmit(){
    if(this.isLoginMode){
      if (this.authForm.invalid)
      return;
    this.isSubmissionInProgress = true;

    signInWithEmailAndPassword(this.auth, this.authForm.value.email, this.authForm.value.password)
    .then((response: UserCredential) => {
      console.log("Login Succeessful:", response );
      this.handleSuccessfulAuth(response);
    })
    .catch(error =>{
      this.isSubmissionInProgress=false;
      console.error('error:', error);
      if(error instanceof Error){
        if(error.message.includes(AuthErrorCodes.INVALID_EMAIL))
        {
          this.updateErrorMessage = 'Email is not valid';
        }
        else if(error.message.includes(AuthErrorCodes.INVALID_EMAIL)){
          this.updateErrorMessage = 'Email is invalid, Please enter a valid one';
        }
        else if(error.message.includes(AuthErrorCodes.WEAK_PASSWORD)){
          this.updateErrorMessage = 'Please enter a stronger password';
        }
        else if(error.message.includes(AuthErrorCodes.EMAIL_EXISTS)){
          this.updateErrorMessage = 'The email is already used for another account';
        }
        else{
          this.updateErrorMessage = 'Something went wrong, please try again.';
        }
      }

    })
    }
    else{
      if (this.authForm.invalid)
      return;
    this.isSubmissionInProgress = true;

    createUserWithEmailAndPassword(this.auth, this.authForm.value.email, this.authForm.value.password)
    .then((response: UserCredential) => {
      console.log("SignUp Succeessful:", response );
      this.redirectToDashboardPage();
    })
    .catch(error =>{
      this.isSubmissionInProgress=false;
      console.error('error:', error);
      if(error instanceof Error){
        if(error.message.includes(AuthErrorCodes.INVALID_EMAIL))
        {
          this.updateErrorMessage = 'Email is not valid';
        }
        else if(error.message.includes(AuthErrorCodes.INVALID_EMAIL)){
          this.updateErrorMessage = 'Email is invalid, Please enter a valid one';
        }
        else if(error.message.includes(AuthErrorCodes.WEAK_PASSWORD)){
          this.updateErrorMessage = 'Please enter a stronger password';
        }
        else if(error.message.includes(AuthErrorCodes.EMAIL_EXISTS)){
          this.updateErrorMessage = 'The email is already used for another account';
        }
        else{
          this.updateErrorMessage = 'Something went wrong, please try again.';
        }
      }

    })
    }

  }
  private handleSuccessfulAuth(response: UserCredential){
    if(response.user.email){
        this.userService.setUserEmail(this.email);
      }
      this.redirectToDashboardPage();
  }
  

  

  onSignInWithGoogle(){
    signInWithPopup(this.auth, this.googleAuthProvider)
      .then(response=>{
        this.redirectToDashboardPage();
      })
      .catch(error =>{
        console.error('error:',error);
        this.updateErrorMessage = 'Something went wrong, please try again.';
      })
  }
  redirectToDashboardPage(){
    this.router.navigate(['./dashboard'])
  }

}


