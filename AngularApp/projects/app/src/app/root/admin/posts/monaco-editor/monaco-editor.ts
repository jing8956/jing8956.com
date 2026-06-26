import {
  Component, ChangeDetectionStrategy,
  viewChild, ElementRef, OnInit
} from '@angular/core';

import '../../../../../../../../node_modules/monaco-editor/esm/nls.messages.zh-cn.js';
import { editor } from 'monaco-editor';

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'json') {
      return new Worker(
        new URL('../../../../../../../../node_modules/monaco-editor/esm/vs/language/json/json.worker.js', import.meta.url), 
        { type: 'module' }
      );
    }
    if (label === 'css' || label === 'scss' || label === 'less') {
      return new Worker(
        new URL('../../../../../../../../node_modules/monaco-editor/esm/vs/language/css/css.worker.js', import.meta.url),
        { type: 'module' }
      );
    }
    if (label === 'html' || label === 'handlebars' || label === 'razor') {
      return new Worker(
        new URL('../../../../../../../../node_modules/monaco-editor/esm/vs/language/html/html.worker.js', import.meta.url),
        { type: 'module' }
      );
    }
    if (label === 'typescript' || label === 'javascript') {
      return new Worker(
        new URL('../../../../../../../../node_modules/monaco-editor/esm/vs/language/typescript/ts.worker.js', import.meta.url),
        { type: 'module' }
      );
    }
    return new Worker(
      new URL('../../../../../../../../node_modules/monaco-editor/esm/vs/editor/editor.worker.js', import.meta.url),
      { type: 'module' }
    );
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

  private divSignal = viewChild.required<ElementRef<HTMLDivElement>>('editorContainer');

  ngOnInit(): void {
    const divElement = this.divSignal().nativeElement;
    editor.create(divElement, {
      language: 'html',
      theme: 'vs-light',
      value: '<p>Hello, world!</p>'
    })
  }

}
