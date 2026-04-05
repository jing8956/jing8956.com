import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MonacoEditorModule } from 'ngx-monaco-editor-v2';

@Component({
  selector: 'app-edit',
  imports: [MonacoEditorModule, FormsModule],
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
