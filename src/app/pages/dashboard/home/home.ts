import { Component, inject, OnInit } from '@angular/core';

import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { UserService } from '../../../services/user.service';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-home',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home { 
  
}
