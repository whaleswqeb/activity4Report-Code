import { Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicServiceService } from '../service/music-service.service';
import { ListAlbums } from '../list-albums/list-albums';
import { Artist } from '../models/artists.model';

@Component({
  selector: 'app-list-artists',
  standalone: true,
  imports: [CommonModule, ListAlbums],
  templateUrl: './list-artists.html',
  styleUrls:['./list-artists.css']
})
export class ListArtists implements OnInit, OnDestroy {
  artists: string[] = [];
  selectedArtist: string | null = null;
  loading = false;
  error: string | null = null;
  private componentActive = true;

  constructor(
    private service: MusicServiceService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone  // Inject NgZone
  ) {
    console.log('ListArtists component created');
  }

  ngOnInit() {
    console.log('ListArtists ngOnInit called');
    this.loadArtists();
  }

  ngOnDestroy() {
    console.log('ListArtists component destroyed');
    this.componentActive = false;
  }

  loadArtists() {
    console.log('loadArtists called');
    
    this.loading = true;
    this.error = null;
    
    // Run the callback inside Angular's zone
    this.ngZone.run(() => {
      this.service.getArtists((artists: Artist[]) => {
        console.log('getArtists callback received:', artists);
        
        // Only update if component is still active
        if (this.componentActive) {
          // Map artists to string array
          this.artists = artists
            .map(a => a.artist)
            .filter(name => name && name.trim() !== '');
          
          console.log('Mapped artists array:', this.artists);
          
          this.loading = false;
          
          // Auto-select first artist if available
          if (this.artists.length > 0) {
            console.log('Auto-selecting first artist:', this.artists[0]);
            this.selectedArtist = this.artists[0];
          }
        }
      });
    });
  }

  onSelectArtist(artist: string) {
    console.log('onSelectArtist called with:', artist);
    if (this.componentActive) {
      this.selectedArtist = artist;
    }
  }

  refreshArtists() {
    console.log('refreshArtists called');
    this.loadArtists();
  }
  getArtistIcon(artist: string): string {
  // Return different icons based on artist name or just random
  const icons = [
    'bi-mic',
    'bi-guitar',
    'bi-music-note',
    'bi-speaker',
    'bi-headphones',
    'bi-radio'
  ];
  const index = artist.length % icons.length;
  return icons[index];
}
}