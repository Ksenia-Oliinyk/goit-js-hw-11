import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
import { list } from 'postcss';

const lightbox = new GLightbox({
  selector: '.gallery a',
});
const listGallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) =>
        `<li class="gallery-item">
        <a class='gallery-link' href='${largeImageURL}'>
          <img class='gallery-image' src=${webformatURL} alt='${tags}'/>
        </a>
        <div class='info'>
        <p class='info-item'>Likes: ${likes}</p>
        <p class='info-item'>Views: ${views}</p>
        <p class='info-item'>Comments: ${comments}</p>
        <p class='info-item'>Downloads: ${downloads}</p>
        </div>
        </li>`
    )
    .join('');

  listGallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}
export function clearGallery() {
  listGallery.innerHTML = '';
}
export function showLoader() {
  loader.classList.remove('is-hidden');
}
export function hideLoader() {
  loader.classList.add('is-hidden');
}
