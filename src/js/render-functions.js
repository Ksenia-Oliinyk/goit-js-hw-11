import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const lightbox = new GLightbox({
  selector: '.gallery a',
});
const listGallery = document.querySelector('.gallery');

export function createGallery(images) {
  const markup = images
    .map(
      image =>
        `<li class=""gallery-item><a class='gallery-link' href=${image.largeImageUrl}><img class='gallery-image' src=${image.webFormatUrl} alt='${image.tags}'/></a></li>`
    )
    .join(' ');

  listGallery.insertAdjacentHTML('beforeend', markup);
}
export function clearGallery() {}
export function showLoader() {}
export function hideLoader() {}
