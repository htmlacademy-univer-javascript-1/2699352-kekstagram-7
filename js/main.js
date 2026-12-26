import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { setOnFormSubmit, hideModal } from './form.js';
import { getData, sendData } from './api.js';
import { showAlert, debounce } from './util.js';
import { showSuccessMessage, showErrorMessage } from './message.js';
import { initFilters, getFilteredPictures } from './filter.js';

const picturesContainerElement = document.querySelector('.pictures');
let photos = [];

const onPicturesContainerClick = (evt) => {
  const thumbnailElement = evt.target.closest('[data-thumbnail-id]');
  if (!thumbnailElement) {
    return;
  }

  evt.preventDefault();
  const picture = photos.find(
    (item) => item.id === Number(thumbnailElement.dataset.thumbnailId)
  );
  if (picture) {
    showBigPicture(picture);
  }
};

const onFormSubmit = async (data) => {
  try {
    await sendData(data);
    hideModal();
    showSuccessMessage();
  } catch (err) {
    showErrorMessage();
  }
};

setOnFormSubmit(onFormSubmit);

const debouncedRenderThumbnails = debounce(renderThumbnails);

getData()
  .then((loadedPhotos) => {
    photos = loadedPhotos;
    initFilters(loadedPhotos, debouncedRenderThumbnails);
    renderThumbnails(getFilteredPictures());
    picturesContainerElement.addEventListener('click', onPicturesContainerClick);
  })
  .catch((err) => {
    showAlert(err.message);
  });
