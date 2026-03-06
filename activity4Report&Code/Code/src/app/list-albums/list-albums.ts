import { Component, Input, OnChanges, SimpleChanges, Output, EventEmitter, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicServiceService } from '../service/music-service.service';
import { Album } from '../models/albums.model';
import { Router, RouterModule } from '@angular/router';
import { DisplayAlbum } from '../display-album/display-album';

@Component({
  selector: 'app-list-albums',
  standalone: true,
  imports: [CommonModule, RouterModule, DisplayAlbum],
  templateUrl: './list-albums.html',
  styleUrl:'./list-albums.css'
})
export class ListAlbums implements OnChanges, OnDestroy {
  @Input() artistName!: string;
  @Output() albumsLoaded = new EventEmitter<number>();

  albums: Album[] = [];
  selectedAlbum: Album | null = null;
  loading = false;
  error: string | null = null;
  
  private componentActive = true;

  constructor(
    private service: MusicServiceService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    console.log('🎵 ListAlbums constructor called');
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['artistName'] && this.artistName && this.componentActive) {
      console.log('🎵 Artist changed to:', this.artistName);
      this.loading = true;
      this.albums = [];
      this.error = null;
      this.selectedAlbum = null;
      this.cdr.detectChanges();
      this.loadAlbums();
    }
  }

  ngOnDestroy() {
    console.log('🎵 ListAlbums destroyed');
    this.componentActive = false;
  }

  loadAlbums() {
    if (!this.componentActive) return;
    
    console.log(`🎵 Loading albums for ${this.artistName}...`);
    
    this.service.getAlbumsOfArtist(this.artistName, (albums: Album[]) => {
      if (this.componentActive) {
        console.log(`🎵 Albums received:`, albums);
        this.albums = albums || [];
        this.loading = false;
        this.albumsLoaded.emit(this.albums.length);
        this.cdr.detectChanges();
      }
    });
  }

  // This is for clicking on the card image/body
  onSelectAlbum(album: Album) {
    if (!this.componentActive) return;
    console.log('🎵 Selected album:', album.albumId);
    this.selectedAlbum = album;
    this.cdr.detectChanges();
  }

  // Edit Album - Navigate to edit page
  editAlbum(album: Album) {
    if (!this.componentActive || !album) return;
    
    console.log('🎵 Editing album:', album.albumId);
    // Stop event from bubbling up to the card click
    event?.stopPropagation();
    
    this.router.navigate(['/edit', album.artist, album.albumId]).then(() => {
      console.log('🎵 Navigated to edit page');
    }).catch(err => {
      console.error('🎵 Navigation error:', err);
    });
  }

  // Delete Album - Show confirmation then delete
  deleteAlbum(id: number) {
    if (!this.componentActive) return;
    
    console.log('🎵 Delete clicked for album ID:', id);
    // Stop event from bubbling up to the card click
    event?.stopPropagation();
    
    if (confirm('Are you sure you want to delete this album? This action cannot be undone.')) {
      console.log('🎵 User confirmed deletion');
      this.loading = true;
      this.cdr.detectChanges();
      
      this.service.deleteAlbum(id, () => {
        if (this.componentActive) {
          console.log('🎵 Album deleted successfully');
          
          // Show success message (optional)
          alert('Album deleted successfully!');
          
          // Reload albums
          this.loadAlbums();
          
          // Clear selected album if it was deleted
          if (this.selectedAlbum?.albumId === id) {
            this.selectedAlbum = null;
          }
          
          this.cdr.detectChanges();
        }
      });
    }
  }

  // Retry loading on error
  retryLoading() {
    if (!this.componentActive) return;
    
    console.log('🎵 Retrying loading');
    this.loading = true;
    this.albums = [];
    this.error = null;
    this.cdr.detectChanges();
    this.loadAlbums();
  }
}