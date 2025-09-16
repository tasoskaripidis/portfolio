import { Component, OnInit } from '@angular/core';
import { AboutComponent } from '../about/about.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  imports: [AboutComponent, ProjectsComponent, ContactComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  showList: boolean = true;

  about: string[] = ['amateur', 'self-taught', 'passionate'];
  currentWord: string = '';
  index = 0;
  intervalid: any;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      // Only run in browser
      this.currentWord = this.about[0];
      this.intervalid = setInterval(() => {
        this.index = (this.index + 1) % this.about.length;
        this.currentWord = this.about[this.index];
      }, 2000);
    }
  }

  btnsList() {
    this.showList = !this.showList;
  }
}
