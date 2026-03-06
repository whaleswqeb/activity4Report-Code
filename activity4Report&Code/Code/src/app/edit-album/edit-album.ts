import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MusicServiceService } from '../service/music-service.service';
import { Album } from '../models/albums.model';

@Component({
  selector: 'app-edit-album',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-album.html',
 styleUrls: ['./edit-album.css']
})
export class EditAlbum implements OnInit, OnDestroy {
  album: Album = {
    albumId: 0,
    title: '',
    artist: '',
    description: '',
    year: new Date().getFullYear().toString(),
    image: '',
    tracks: []
  };
  
  loading = false;
  error: string | null = null;
  saved = false;
  private componentActive = true;

  constructor(
    private route: ActivatedRoute,
    private service: MusicServiceService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    console.log('📝 EditAlbum constructor called');
  }

  ngOnInit() {
    console.log('📝 EditAlbum ngOnInit started');
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const artist = this.route.snapshot.paramMap.get('artist');
    console.log('📝 ID from route:', id);
    console.log('📝 Artist from route:', artist);
    
    if (id && !isNaN(id)) {
      this.loadAlbum(id);
    } else {
      this.error = 'Invalid album ID';
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  ngOnDestroy() {
    console.log('📝 EditAlbum destroyed');
    this.componentActive = false;
  }

  loadAlbum(id: number) {
    if (!this.componentActive) return;
    
    console.log('📝 loadAlbum called with ID:', id);
    this.loading = true;
    this.error = null;
    this.album = this.getEmptyAlbum(); // Reset album
    this.cdr.detectChanges();
    
    this.service.getAlbumById(id, (data: Album) => {
      console.log('📝 Callback received album:', data);
      
      if (this.componentActive) {
        if (data && data.albumId !== 0) {
          this.album = data;
          console.log('📝 Album loaded:', this.album);
        } else {
          this.error = 'Album not found';
          this.album = this.getEmptyAlbum();
        }
        
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  update() {
    if (this.loading || this.saved || !this.componentActive) return;

    console.log('📝 update called with album:', this.album);
    
    if (!this.album.title || !this.album.artist) {
      this.error = 'Title and Artist are required fields';
      this.cdr.detectChanges();
      return;
    }

    this.loading = true;
    this.error = null;
    this.cdr.detectChanges();
    
    this.service.updateAlbum(this.album, () => {
      console.log('📝 Update callback received');
      
      if (this.componentActive) {
        this.saved = true;
        this.loading = false;
        this.cdr.detectChanges();
        
        console.log('📝 Album updated successfully, navigating...');
        
        setTimeout(() => {
          if (this.componentActive) {
            this.router.navigate(['/list-artists']);
          }
        }, 500); // Increased delay to show success message
      }
    });
  }

  cancel() {
    console.log('📝 Cancel clicked');
    if (!this.loading && this.componentActive) {
      this.router.navigate(['/list-artists']);
    }
  }

  private getEmptyAlbum(): Album {
    return {
      albumId: 0,
      title: '',
      artist: '',
      description: '',
      year: new Date().getFullYear().toString(),
      image: '',
      tracks: []
    };
  }
}