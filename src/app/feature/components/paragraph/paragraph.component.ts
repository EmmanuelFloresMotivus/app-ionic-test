import { Component, input, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonText } from "@ionic/angular/standalone";

@Component({
  selector: 'app-paragraph',
  templateUrl: './paragraph.component.html',
  styleUrls: ['./paragraph.component.scss'],
  imports: [IonHeader,IonToolbar, IonText]
})
export class ParagraphComponent  implements OnInit {

  subtitle  = input.required<string>();

  constructor() { }

  ngOnInit() {}

}
