import {
  Component, ChangeDetectionStrategy,
  viewChild, ElementRef, OnInit, OnDestroy,
  input, model
} from '@angular/core';

import { editor } from 'monaco-editor';

@Component({
  selector: 'lib-monaco-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './monaco-editor.html',
  styleUrl: './monaco-editor.scss'
})
export class MonacoEditor implements OnInit, OnDestroy {

  private editorInstance: editor.IStandaloneCodeEditor | null = null;
  private divSignal = viewChild.required<ElementRef<HTMLDivElement>>('editorContainer');

  language = input<string>();
  theme = input<string>();

  value = model.required<string>();

  ngOnInit(): void {
    const divElement = this.divSignal().nativeElement;

    this.editorInstance = editor.create(divElement, {
      language: this.language(),
      theme: this.theme(),
      value: this.value()
    });

    this.editorInstance.onDidChangeModelContent((e) => {
      const value = this.editorInstance?.getValue() ?? '';
      this.value.set(value);
    })
  }

  ngOnDestroy(): void {
    this.editorInstance?.dispose();
  }

}
