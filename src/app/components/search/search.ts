import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {

  selected = output<String>();

  out = signal('');

  onInputChange(value: string){
     this.selected.emit(value);

     this.out.set(value);
  }
}
