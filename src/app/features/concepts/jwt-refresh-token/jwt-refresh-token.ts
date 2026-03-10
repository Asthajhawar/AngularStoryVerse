import { JsonPipe, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-jwt-refresh-token',
  imports: [JsonPipe, NgIf],
  templateUrl: './jwt-refresh-token.html',
  styleUrl: './jwt-refresh-token.css',
})
export class JwtRefreshToken implements OnInit {
  userData: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // simulate expired token
    localStorage.setItem('accessToken', 'expired-token');
  }

  callProtectedApi() {
    this.http.get('https://jsonplaceholder.typicode.com/users/1').subscribe({
      next: (res) => (this.userData = res),
      error: (err) => console.error(err),
    });
  }
}
