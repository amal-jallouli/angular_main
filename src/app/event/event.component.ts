import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Evt } from 'src/Models/Evt';
import { EventService } from 'src/Services/event.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { EvtCreateComponent } from '../evt-create/evt-create.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { EvtDetailsComponent } from '../evt-details/evt-details.component';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css']
})
export class EventComponent implements OnInit, AfterViewInit {
  //dataSource: Evt[] = [];
  dataSource: MatTableDataSource<Evt> = new MatTableDataSource<Evt>();
  displayedColumns: string[] = ['id', 'titre', 'datedebut', 'dateFin', 'Lieu', 'actions']; //table headers

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private ES: EventService, private dialog: MatDialog) { }


  open() {
    //code to open the dialog
    let dialogRef = this.dialog.open(EvtCreateComponent);
    dialogRef.afterClosed().subscribe(res => {
      //appel du service (fonction POST) pour ajouter un evt
      if (res) { //bch ken chkoun 7at form fergha mayetzedlich star feragh fl liste --> matet3adech
        this.ES.addEvent(res).subscribe(() => {
          this.fetchEvents();
        });
      }
    });
  }

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents(): void {
    this.ES.GetAllEvents().subscribe((m) => {
      this.dataSource.data = m;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  openEdit(id: String) {
    const DialogConfig = new MatDialogConfig();
    DialogConfig.data = id;
    //code to open the dialog
    let dialogC = this.dialog.open(EvtCreateComponent, DialogConfig);
    //envoyer des donnees vers la boite (id)
    dialogC.afterClosed().subscribe(res => {
      //appel du service (fonction PUT) pour ajouter un evt
      if (res) {
        this.ES.updateEvent(res,id).subscribe(() => {
          this.fetchEvents();
        });
      }
    } );
  }
  openView(id: String) {
  this.ES.getEventById(id).subscribe((evt) => {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = evt;

    this.dialog.open(EvtDetailsComponent, dialogConfig);
  });
}
}
