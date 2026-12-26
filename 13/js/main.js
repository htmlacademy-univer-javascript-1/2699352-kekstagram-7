import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { setOnFormSubmit, hideModal } from './form.js';
import { getData, sendData } from './api.js';
import { showAlert, debounce } from './util.js';
import { showSuccessMessage, showErrorMessage } from './message.js';
import { initFilters, getFilteredPictures } from './filter.js';

const picturesContainer = document.querySelector('.pictures');
let photos = [];

const onPicturesContainerClick = (evt) => {
  const thumbnail = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnail) {
    return;
  }

  evt.preventDefault();
  const picture = photos.find(
    (item) => item.id === Number(thumbnail.dataset.thumbnailId)
  );
  if (picture) {
    showBigPicture(picture);
  }
};

setOnFormSubmit(async (data) => {
  try {
    await sendData(data);
    hideModal();
    showSuccessMessage();
  } catch (err) {
    showErrorMessage();
  }
});

const debouncedRenderThumbnails = debounce(renderThumbnails);

getData()
  .then((loadedPhotos) => {
    photos = loadedPhotos;
    initFilters(loadedPhotos, debouncedRenderThumbnails);
    renderThumbnails(getFilteredPictures());
    picturesContainer.addEventListener('click', onPicturesContainerClick);
  })
  .catch((err) => {
    showAlert(err.message);
  });

