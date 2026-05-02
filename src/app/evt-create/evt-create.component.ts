import { Component, Inject, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { EventService } from 'src/Services/event.service';

@Component({
  selector: 'app-evt-create',
  templateUrl: './evt-create.component.html',
  styleUrls: ['./evt-create.component.css']
})
export class EvtCreateComponent implements OnInit {

  //01-forcage de type => Boite
  constructor(private dialogRef: MatDialogRef<EvtCreateComponent>,
    private ES: EventService, private router: Router,
    @Inject(MAT_DIALOG_DATA) private data: any) {
    if (data) {
      console.log("data", data);
      this.ES.getEventById(data).subscribe((R) => {
        this.form = new FormGroup({
          id: new FormControl(R.id),
          titre: new FormControl(R.titre),
          datedebut: new FormControl(R.datedebut),
          dateFin: new FormControl(R.dateFin),
          Lieu: new FormControl(R.Lieu)
        })
      });
    }
    else {
      this.ngOnInit();
    }
  }
  //02-declaration do from
  form!:FormGroup

  //03-initialisation of form
  ngOnInit(): void {
    this.form = new FormGroup({
      titre: new FormControl(null),
      datedebut: new FormControl(null),
      dateFin: new FormControl(null),
      Lieu: new FormControl(null)
    })
  }

  //04-save()
  save() {
        this.dialogRef.close(this.form.value);
    }

  //05-close()
  close() {
        this.dialogRef.close();
    }
}
