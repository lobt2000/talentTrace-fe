import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ImageSrcPipe } from '../../pipes/image-src.pipe';
import { MoreOptionsComponent } from '../more-options/more-options.component';
import { CollapseItemListComponent } from './collapse-item-list.component';

@NgModule({
  declarations: [CollapseItemListComponent],
  imports: [CommonModule, TranslatePipe, MoreOptionsComponent, ImageSrcPipe],
  exports: [CollapseItemListComponent],
})
export class CollapseItemListModule {}
