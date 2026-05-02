import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';


@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  form!: FormGroup
  idcourant!: string;
  constructor(private MS: MemberService, private router: Router, private activatedRoute: ActivatedRoute) { }

  //initialize the form
  ngOnInit(): void {

    //recuperer la route active
    this.idcourant = this.activatedRoute.snapshot.params['id'] //recuperer l'id de la route active, si l'id existe c'est que c'est une modification, sinon c'est une creation

    //chercher id dans la base de données
    if (this.idcourant) {
      //if id exists, it's an edit
      this.MS.GetMemberById(this.idcourant).subscribe((M) => {
        this.form = new FormGroup({
          cin: new FormControl(M.cin, [Validators.required]),
          name: new FormControl(M.name),
          type: new FormControl(M.type),
          createdDate: new FormControl(M.createdDate)
        })
      })
    }
    else {
      this.form = new FormGroup({
        cin: new FormControl(null, [Validators.required]),
        name: new FormControl(null),
        type: new FormControl(null),
        createdDate: new FormControl(null)
      })
    }
  }

  sub() {
    //recup des données du formulaire
    if (this.idcourant) {
      this.MS.updateMember(this.idcourant, this.form.value).subscribe(() => {
        this.router.navigate(['']);
      })
    }
    else {

      this.MS.addMember(this.form.value).subscribe(() => {
        this.router.navigate(['']);
      })
    }
  }
}
