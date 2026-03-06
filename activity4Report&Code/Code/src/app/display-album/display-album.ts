import { Component, OnInit, OnDestroy, ChangeDetectorRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MusicServiceService } from '../service/music-service.service';
import { Album } from '../models/albums.model';

@Component({
  selector: 'app-display-album',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display-album.html',
  styleUrl:'./display-album.css'
})
export class DisplayAlbum implements OnInit, OnDestroy {
  
@Input() album: Album | null = null;
  loading = false;
  error: string | null = null;
  private componentActive = true;

  constructor(
    private route: ActivatedRoute,
    private service: MusicServiceService,
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) {
    console.log('🔷 DisplayAlbum constructor called');
  }

  ngOnInit() {
    console.log('🔷 DisplayAlbum ngOnInit started');
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('🔷 ID from route:', id);
    
    if (id && !isNaN(id)) {
      this.loadAlbum(id);
    } else {
      this.error = 'Invalid album ID';
      this.loading = false;
      this.cdr.detectChanges(); 
    }
  }

  ngOnDestroy() {
    console.log('🔷 DisplayAlbum destroyed');
    this.componentActive = false;
  }

  loadAlbum(id: number) {
    if (!this.componentActive) return;
    
    console.log('🔷 loadAlbum called with ID:', id);
    this.loading = true;
    this.error = null;
    this.cdr.detectChanges(); 
    
    this.service.getAlbumById(id, (album: Album) => {
      console.log('🔷 Callback received album:', album);
      
      if (this.componentActive) {
        this.album = album;
        this.loading = false;
        
        console.log('🔷 Album set, loading false');
        
        if (!this.album || this.album.albumId === 0) {
          this.error = 'Album not found';
          this.album = null;
        }
        
        
        this.cdr.detectChanges();
        console.log('🔷 Change detection forced');
      }
    });
  }

  showLyrics(lyrics: string) {
    alert(lyrics);
  }

  openVideo(videoUrl: string) {
    if (videoUrl) {
      window.open(videoUrl, '_blank');
    }
  }

  goBack() {
    this.router.navigate(['/list-artists']);
  }

  editAlbum() {
    if (this.album) {
      this.router.navigate(['/edit', this.album.artist, this.album.albumId]);
    }
  }

  deleteAlbum() {
    if (this.album && confirm('Are you sure you want to delete this album?')) {
      this.loading = true;
      this.cdr.detectChanges();
      
      this.service.deleteAlbum(this.album.albumId, () => {
        this.router.navigate(['/list-artists']);
      });
    }
  }
}