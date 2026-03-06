import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MusicServiceService } from '../service/music-service.service';

@Component({
  selector: 'app-delete-album',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-album.html',
})
export class DeleteAlbum implements OnInit {
  id!: number;
  loading = false;
  error: string | null = null;
  deleted = false; // Track if deletion was successful

  constructor(
    private route: ActivatedRoute,
    private service: MusicServiceService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
  }

  confirmDelete() {
    // Prevent multiple deletion attempts
    if (this.loading || this.deleted) return;
    
    this.loading = true;
    this.error = null;
    
    this.service.deleteAlbum(this.id, () => {
      // Success callback
      this.deleted = true;
      this.loading = false;
      // Navigate after successful deletion
      this.router.navigate(['/list-artists']);
    });
  }

  cancel() {
    if (!this.loading) {
      this.router.navigate(['/list-artists']);
    }
  }
}