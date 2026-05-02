import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Evt } from 'src/Models/Evt';

@Component({
  selector: 'app-evt-details',
  templateUrl: './evt-details.component.html',
  styleUrls: ['./evt-details.component.css']
})
export class EvtDetailsComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public event: Evt) {}
}

