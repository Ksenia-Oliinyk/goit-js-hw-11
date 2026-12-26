import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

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
        <a class='gallery-link' href='${largeImageURL}' data-description="${tags}">
          <img class='gallery-image' src='${webformatURL}' alt='${tags}'/>
        </a>
        <div class='info'>
        <p class='info-item'><b>Likes</b> ${likes}</p>
        <p class='info-item'><b>Views</b> ${views}</p>
        <p class='info-item'><b>Comments</b> ${comments}</p>
        <p class='info-item'><b>Downloads</b> ${downloads}</p>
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
