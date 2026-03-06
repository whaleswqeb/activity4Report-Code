import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './welcome.html',
  styleUrls: ['./welcome.scss']
})
export class WelcomeComponent {
  title = 'My Music Collection';
  features = [
    { icon: '🎵', title: 'Browse Artists', description: 'Explore your favorite artists and their discography' },
    { icon: '📀', title: 'Discover Albums', description: 'View album details, track listings, and more' },
    { icon: '✏️', title: 'Manage Collection', description: 'Add, edit, or remove albums from your collection' }
  ];
}