import {
  Component, ChangeDetectionStrategy,
  viewChild, ElementRef, OnInit
} from '@angular/core';

import { editor } from 'monaco-editor';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker'
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker'
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker'

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'json') {
      return new JsonWorker()
    }
    if (label === 'css' || label === 'scss' || label === 'less') {
      return new CssWorker()
    }
    if (label === 'html' || label === 'handlebars' || label === 'razor') {
      return new HtmlWorker()
    }
    if (label === 'typescript' || label === 'javascript') {
      return new TsWorker()
    }
    return new EditorWorker()
  }
}

@Component({
  selector: 'app-monaco-editor',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './monaco-editor.html',
  styleUrl: './monaco-editor.scss',
})
export default class MonacoEditor implements OnInit {

  private divElRequired = viewChild.required<ElementRef<HTMLDivElement>>('editorContainer');

  ngOnInit(): void {
    const divEl = this.divElRequired().nativeElement;
    editor.create(divEl, {
      language: 'html',
      theme: 'vs-light',
      value: '<p>Hello, world!</p>'
    })
  }

}
