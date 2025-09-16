import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [NgFor],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  hoveredIndex: number | null = null;
  showmodal: number | null = null;

  showDetails(index: number) {
    this.hoveredIndex = index;
  }

  hide() {
    this.hoveredIndex = null;
  }

  projects = [
    {
      title: 'coffee shop',
      tech: 'html, css, js, angular',
      img: '/coffe.jpg',
      live: 'https://coffee-shop-268df.web.app/',
      github: 'https://github.com/tasoskaripidis/Coffees',
      description:
        'A coffee shop web application where users can browse available coffees (fetched from an API), view details, and add selected items to their shopping cart',
    },
    {
      title: 'trivial quiz',
      tech: 'html, css, js, angular',
      img: '/trivia-quiz.jpg',
      live: 'https://trivial-quiz-5146b.web.app/',
      github: 'https://github.com/tasoskaripidis/Trivial-Quiz-',
      description:
        'A trivial quiz game where you see a question and must answer correctly to score points.',
    },
    {
      title: 'movies app',
      tech: 'html, css, js, angular',
      img: '/pocorn.jpg',
      live: 'https://online-movies-e7e6d.web.app/',
      github: 'https://github.com/tasoskaripidis/Online-movies',
      description:
        'I created a movie website where users can browse movies, view detailed information, filter movies by title, and add their favorites to a personalized list. The site integrates data from two different movie APIs to provide comprehensive and up-to-date movie information.',
    },
    {
      title: 'to do list',
      tech: 'html, css, js, angular',
      img: '/list.png',
      live: 'https://todo-list-3c31a.web.app/',
      github: 'https://github.com/tasoskaripidis/TO-DO-LIST',
      description:
        'A simple To-Do List app where you can add items, edit them, delete them, or mark them as completed. Depending on the status of each task, you can also view your tasks in the corresponding category for better organization',
    },
    {
      title: 'lol',
      tech: 'html, css, js, angular',
      img: '/riot-games2233.jpg',
      live: 'https://lol-game-9abf4.web.app/',
      github:
        'https://github.com/tasoskaripidis/clone-enviroment-of-leauge-of-legends-desktop-game/tree/main/riot-game',
      log: 'username:tasos / password:123456789',
      description:
        'As a passionate League of Legends player, I recreated a MOBA-style game environment using Angular.',
    },
  ];

  showProject(project: number) {
    console.log(project);
    this.showmodal = project;
  }

  closeModal() {
    this.showmodal = null;
  }
}
