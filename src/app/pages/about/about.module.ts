import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { AboutRoutingModule } from './about-routing.module';
import { AboutComponent } from './about.component';
import { OverviewCarouselComponent } from './overview-carousel/overview-carousel.component';


@NgModule({
  declarations: [
    AboutComponent,
    OverviewCarouselComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    AboutRoutingModule,
  ],
  exports:[]
})
export class AboutModule { }
