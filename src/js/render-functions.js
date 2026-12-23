import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({
  selector: '.gallery a',
  loop: true,
});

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
      }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
          <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
        </a>
        <ul class="info">
          <li class="info-item">
            <p class="info-label">Likes</p>
            <p class="info-value">${likes}</p>
          </li>
          <li class="info-item">
            <p class="info-label">Views</p>
            <p class="info-value">${views}</p>
          </li>
          <li class="info-item">
            <p class="info-label">Comments</p>
            <p class="info-value">${comments}</p>
          </li>
          <li class="info-item">
            <p class="info-label">Downloads</p>
            <p class="info-value">${downloads}</p>
          </li>
        </ul>
      </li>`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}
