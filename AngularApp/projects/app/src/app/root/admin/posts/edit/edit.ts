import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonacoEditor } from 'lib/monaco-editor';

import MonacoEnvironment from '../../../../MonacoEnvironment';

@Component({
  selector: 'app-edit',
  imports: [FormsModule, MonacoEditor],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export default class Edit {

  constructor() {
    self.MonacoEnvironment = MonacoEnvironment;
  }

  value = signal<string>('<p>Hello, world!</p>');

}
