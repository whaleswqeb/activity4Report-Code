import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Artist } from '../models/artists.model';
import { Album } from '../models/albums.model';
@Injectable({
  providedIn: 'root'
})
export class MusicServiceService {

  private host = 'http://localhost:5000';
  constructor(private http: HttpClient) {}
  public getArtists(callback: (artists: Artist[]) => void): void {
    this.http.get<any>(this.host + '/artists')
      .subscribe({
        next: (response: any) => {  
          let artistsArray: any[] = [];
          if (response && response.artists && Array.isArray(response.artists)) {
            artistsArray = response.artists;
          } else if (Array.isArray(response)) {     
            artistsArray = response;
          } else {
            artistsArray = [];
          }
          const mappedArtists: Artist[] = artistsArray.map((a: any) => ({ 
            artist: a.artist || a.name || '' 
          }));
          callback(mappedArtists);
        },
        error: (error: any) => {
          console.error('Error fetching artists:', error);
          callback([]);
        }
      });
  }

  public getAlbums(callback: (albums: Album[]) => void): void {
    this.http.get<any>(this.host + '/albums')
      .subscribe({
        next: (response: any) => {
          console.log('Albums response:', response);
          
          let albumsArray: any[] = [];
          
          if (response && response.albums && Array.isArray(response.albums)) {
       
            albumsArray = response.albums;
          } else if (Array.isArray(response)) {
       
            albumsArray = response;
          } else {
            albumsArray = [];
          }
          
          const mappedAlbums: Album[] = albumsArray.map((album: any) => 
            this.mapApiAlbumToComponent(album)
          );
          callback(mappedAlbums);
        },
        error: (error: any) => {
          console.error('Error fetching albums:', error);
          callback([]);
        }
      });
  }
  

  public getAlbumsOfArtist(artistName: string, callback: (albums: Album[]) => void): void {
    const encodedArtist = encodeURIComponent(artistName);
    const url = this.host + '/albums/' + encodedArtist;
    console.log('Fetching albums for artist:', url);
    
    this.http.get<any>(url)
      .subscribe({
        next: (response: any) => {
          console.log('Albums received for artist:', response);
          
          let albumsArray: any[] = [];
          
          if (response && response.albums && Array.isArray(response.albums)) {
            // Response has albums property
            albumsArray = response.albums;
          } else if (Array.isArray(response)) {
            // Response is directly an array
            albumsArray = response;
          } else {
            albumsArray = [];
          }
          
          const mappedAlbums: Album[] = albumsArray.map((album: any) => 
            this.mapApiAlbumToComponent(album)
          );
          callback(mappedAlbums);
        },
        error: (error: any) => {
          console.error('Error fetching albums:', error);
          callback([]);
        }
      });
  }

public getAlbumById(id: number, callback: (album: Album) => void): void {
  const url = this.host + '/albums?albumId=' + id;
  console.log('Fetching album by ID:', url);
  
  this.http.get<any>(url)
    .subscribe({
      next: (response: any) => {
        console.log('Album response:', response);
       
        let album = null;
        
        if (response && response.albums && Array.isArray(response.albums) && response.albums.length > 0) {
   
          console.log('Found album in response.albums array');
          album = response.albums[0];
        } else if (Array.isArray(response) && response.length > 0) {
          // Response is an array with one item
          console.log('Found album in response array');
          album = response[0];
        } else if (response && typeof response === 'object' && !Array.isArray(response)) {
          // Response is a single object
          console.log('Response is a single object');
          album = response;
        }
        
        if (album) {
          console.log('Album found, mapping to component:', album);
          callback(this.mapApiAlbumToComponent(album));
        } else {
          console.error('Album not found with id:', id);
          callback(this.getEmptyAlbum());
        }
      },
      error: (error: any) => {
        console.error('Error fetching album by ID:', error);
        callback(this.getEmptyAlbum());
      }
    });
}

  // POST /albums - Create a new album
  public createAlbum(album: Album, callback: () => void): void {
    const apiAlbum = this.mapComponentAlbumToApi(album);
    console.log('Creating album:', apiAlbum);
    
    this.http.post<any>(this.host + '/albums', apiAlbum)
      .subscribe({
        next: (data: any) => {
          console.log('Album created:', data);
          callback();
        },
        error: (error: any) => {
          console.error('Error creating album:', error);
          callback();
        }
      });
  }

  // PUT /albums - Update an album
  public updateAlbum(album: Album, callback: () => void): void {
    const apiAlbum = this.mapComponentAlbumToApi(album);
    console.log('Updating album:', apiAlbum);
    
    this.http.put<any>(this.host + '/albums', apiAlbum)
      .subscribe({
        next: (data: any) => {
          console.log('Album updated:', data);
          callback();
        },
        error: (error: any) => {
          console.error('Error updating album:', error);
          callback();
        }
      });
  }

  // DELETE /albums/:albumId - Delete an album by ID
  public deleteAlbum(id: number, callback: () => void): void {
    console.log('Deleting album with id:', id);
    
    this.http.delete<any>(this.host + '/albums/' + id)
      .subscribe({
        next: (data: any) => {
          console.log('Album deleted:', data);
          callback();
        },
        error: (error: any) => {
          console.error('Error deleting album:', error);
          callback();
        }
      });
  }

  // Helper method to create an empty album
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

  // Helper method to map API album to component album
  private mapApiAlbumToComponent(apiAlbum: any): Album {
    if (!apiAlbum) return this.getEmptyAlbum();
    
    return {
      albumId: apiAlbum.albumId || apiAlbum.id || 0,
      title: apiAlbum.title || apiAlbum.album || '',
      artist: this.extractArtistName(apiAlbum.artist) || '',
      description: apiAlbum.description || '',
      year: apiAlbum.year ? apiAlbum.year.toString() : new Date().getFullYear().toString(),
      image: apiAlbum.image || apiAlbum.artwork || '',
      tracks: apiAlbum.tracks || []
    };
  }

  // Helper method to map component album to API album
  private mapComponentAlbumToApi(componentAlbum: Album): any {
    return {
      albumId: componentAlbum.albumId,
      title: componentAlbum.title,
      artist: componentAlbum.artist,
      description: componentAlbum.description,
      year: componentAlbum.year,
      image: componentAlbum.image,
      tracks: componentAlbum.tracks
    };
  }

  // Helper method to extract artist name
  private extractArtistName(artist: any): string {
    if (!artist) return '';
    if (typeof artist === 'string') return artist;
    if (typeof artist === 'object') {
      return artist.name || artist.artist || '';
    }
    return '';
  }
}