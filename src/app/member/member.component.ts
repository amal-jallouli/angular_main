import { Component, OnInit } from '@angular/core';
import { Member } from 'src/Models/Member';
import { MemberService } from 'src/Services/member.service';
import { ConfirmComponent } from '../confirm/confirm.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {

  //dependency injection to assure decoupling between the component and the service
  constructor(private MS: MemberService, private dialog: MatDialog) { }
  dataSource: Member[] = []  // for now it's "any", if i had modéle it would be Member (object)?? //datasource is a table??

  displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createdDate', 'action']; //table headers

  ngOnInit(): void {
    //appeler le service et attendre la reponse
    this.MS.GetAllMembers().subscribe((data) => { this.dataSource = data; })
  }
  delete(id: string) {

    //lancer la boite
    let x = this.dialog.open(ConfirmComponent)

    //attendre la reponse de la boite de dialogue
    x.afterClosed().subscribe((res) => {
      if (res) {
        //si click sur oui, lancer la requete de suppression
        this.MS.deleteMember(id).subscribe(() => {
          this.MS.GetAllMembers().subscribe((data) => { this.dataSource = data; })
        })

      }
    }
    )
  }
}
