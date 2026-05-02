import { Component } from '@angular/core';
import { EventService } from 'src/Services/event.service';
import { MemberService } from 'src/Services/member.service';
import { ChartDataset, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  NbMembers: number = 0;
  NbEvents: number = 0;
  NbTools: number = 0;

  //pie chart
  chartDataPie: ChartDataset[] = [
    {
      label: '$ in millions',
      data: []
    }
  ];
  chartLabelsPie: string[] = ['Teacher', 'Student'];
  nbTeachers: number = 0;
  nbStudents: number = 0;
  chartOptionsPie: ChartOptions = {};

  //Line chart
  chartDataLine: ChartDataset[] = [
    {
      label: '$ in millions',
      data: []
    }
  ];
  chartLabelsLine: string[] = [];
  chartOptionsLine: ChartOptions = {};

  //doughnut chart
  chartDataDoughnut: ChartDataset[] = [
    {
      label: '$ in millions',
      data: []
    }
  ];
  chartLabelsDoughnut: String[] = [];
  chartOptionsDoughnut: ChartOptions = {};

  constructor(private MS: MemberService,
    private ES: EventService)
  {
    this.MS.GetAllMembers().subscribe(Response=> {
      this.NbMembers = Response.length
      this.nbTeachers = Response.filter(e=>e.type === "Teacher").length;
      this.nbStudents = Response.filter(e => e.type === "Student").length;
      this.chartDataPie =[
        {
          data: [this.nbTeachers, this.nbStudents]
        }
      ];

      this.chartLabelsLine = Response.map(member => member.name);
      const memberEventCounts = Response.map(member =>
        member.tab_Events ? member.tab_Events.length : 0
      );

      this.chartDataLine = [
        {
          data: memberEventCounts
        }
      ];
    });

    this.ES.GetAllEvents().subscribe(ResponseE=> {
      this.NbEvents = ResponseE.length;
      const Lieux = [...new Set(ResponseE.map(e => e.Lieu))];
      this.chartLabelsDoughnut = Lieux;
      const count = Lieux.map(e => ResponseE.filter((l => l.Lieu == e)).length);
      this.chartDataDoughnut = [
        { data: count }
      ]
    });
  }
}
