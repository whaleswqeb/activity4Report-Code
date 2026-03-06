import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MusicServiceService } from '../service/music-service.service';
import { Album } from '../models/albums.model';

@Component({
  selector: 'app-create-album',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-album.html',
  styleUrls:['./create-album.css']
})
export class CreateAlbum {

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

  constructor(
    private service: MusicServiceService,
    private router: Router
  ) {}

  onSubmit() {
    this.loading = true;
    this.error = null;
    
    this.service.createAlbum(this.album, () => {
      this.loading = false;
    
      this.router.navigate(['/albums']);
    });
  }

  onCancel() {
    this.router.navigate(['/albums']);
  }
  triggerImageUpload() {
  // You can implement actual image upload here
  console.log('Image upload triggered');
}
}