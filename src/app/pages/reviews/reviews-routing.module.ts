import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ReviewComponent } from './reviews.component';
import { WriteReviewComponent } from './write-review/write-review.component';


const routes: Routes = [
  {
    path: '',
    component: ReviewComponent
  },
  {
    path: 'write-review/:id',
    component: WriteReviewComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReviewRoutingModule { }
