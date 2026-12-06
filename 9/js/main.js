import { generatePhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import './form.js';

const picturesContainer = document.querySelector('.pictures');
const photos = generatePhotos();

renderThumbnails(photos);

picturesContainer.addEventListener('click', (evt) => {
  const thumbnail = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnail) {
    return;
  }

  evt.preventDefault();
  const picture = photos.find(
    (item) => item.id === Number(thumbnail.dataset.thumbnailId)
  );
  showBigPicture(picture);
});
