import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

interface Friend {
  id: string
  avatar: string
  background: string | undefined
  websiteUrl: string
  websiteTitle: string
  summary: string
}

@Component({
  selector: 'app-friends',
  templateUrl: './friends.component.html',
  styleUrls: ['./friends.component.scss']
})
export class FriendsComponent implements OnInit {
  constructor(private http: HttpClient) { }

  friends: Friend[] = []

  ngOnInit(): void {
    this.http.get<Friend[]>(`${environment.apiUrl}/api/friends`).subscribe(friends => this.friends = friends);
  }
}
