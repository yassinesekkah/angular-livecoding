import { Component, input } from '@angular/core';
import { ModelCard } from '../model-card/model-card';
import { Model } from '../../models/Model';

@Component({
  selector: 'app-model-list',
  imports: [ModelCard],
  templateUrl: './model-list.html',
  styleUrl: './model-list.css',
})
export class ModelList {

  modelsList = input.required<Model[]>();
}
