import { Component, effect, signal } from '@angular/core';
import { Search } from '../../components/search/search';
import { ModelList } from '../../components/model-list/model-list';
import { Model } from '../../models/Model';
import { models } from '../../data';

@Component({
  selector: 'app-catalogue',
  imports: [Search, ModelList],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {

  CatalogueModels  = signal<Model[]>([]);

  loading = signal<boolean>(true);

  constructor(){
    
    effect(() => {
      setTimeout(() => {
          this.CatalogueModels.set(models)

          this.loading.set(false);
      }, 1000);


    });


  }

  inputValue = signal<string>('');

  onInputChange(){

    

  }




}
