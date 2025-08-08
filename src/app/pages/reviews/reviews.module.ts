import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReviewRoutingModule } from './reviews-routing.module';
import { ReviewComponent } from './reviews.component';
import { WriteReviewComponent } from './write-review/write-review.component';


@NgModule({
  declarations: [
    ReviewComponent,
    WriteReviewComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReviewRoutingModule,
  ],
  exports:[]
})
export class ReviewModule { }
