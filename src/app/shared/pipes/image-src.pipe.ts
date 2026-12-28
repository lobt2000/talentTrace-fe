import { Pipe, PipeTransform } from '@angular/core';

export const DEFAULT_AVATAR = 'assets/img/dev-company-logo.jpeg';

/** Images are saved either as a URL or as `{ data: 'data:...' }`. */
@Pipe({ name: 'imageSrc' })
export class ImageSrcPipe implements PipeTransform {
  transform(image: string | { data?: string } | null | undefined): string {
    return (typeof image === 'string' ? image : image?.data) || DEFAULT_AVATAR;
  }
}
