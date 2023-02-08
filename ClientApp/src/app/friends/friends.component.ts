import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Friend {
  id: string
  avatar: string
  websiteUrl: string
  websiteTitle: string
  summary: string
}

const friendsUrl = 'api/friends'

@Component({
  selector: 'app-friends',
  templateUrl: './friends.component.html',
  styleUrls: ['./friends.component.scss']
})
export class FriendsComponent implements OnInit {
  constructor(private http: HttpClient) { }

  friends: Friend[] = []

  ngOnInit(): void {
    this.http.get<Friend[]>(friendsUrl).subscribe(friends => this.friends = friends);
  }
}
