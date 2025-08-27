// home.component.ts
import { Component, OnInit } from '@angular/core';
import { ScriptInitializerService } from 'src/app/services/script-initializer.service'

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  services = [
    {
      icon: 'assets/frontoffice/images/svg/001-options.svg',
      title: 'Digital Strategy',
      description: 'A small river named Duden flows by their place and supplies it with the necessary regelialia.'
    },
    // ... add all your services here
  ];

  skills = [
    { name: 'WordPress', percentage: 90 },
    { name: 'HTML/CSS', percentage: 99 },
    { name: 'jQuery', percentage: 95 },
    { name: 'Design', percentage: 100 }
  ];

  testimonials = [
    {
      text: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
      author: 'Eric Ingram',
      position: 'Product Designer @facebook',
      image: 'assets/frontoffice/images/person_man_1.jpg'
    },
    // ... add all testimonials
  ];

  constructor(private scriptInitializer: ScriptInitializerService) { }

  ngOnInit(): void {
    // Initialize scripts after a brief delay to ensure DOM is rendered
    setTimeout(() => {
      this.scriptInitializer.initializeScripts();
    }, 500);
  }
  
}