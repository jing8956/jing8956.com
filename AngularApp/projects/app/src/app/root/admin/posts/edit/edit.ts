import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import MonacoEditor from '../monaco-editor/monaco-editor';

@Component({
  selector: 'app-edit',
  imports: [FormsModule, MonacoEditor],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export default class Edit {

  editorOptions = {
    theme: 'vs',
    language: 'html',
  };

  code: string = '<p>Hello, world!</p>';

}
