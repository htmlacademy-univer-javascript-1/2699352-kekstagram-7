import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { setOnFormSubmit, hideModal } from './form.js';
import { getData, sendData } from './api.js';
import { showAlert } from './util.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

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

getData()
  .then((loadedPhotos) => {
    photos = loadedPhotos;
    renderThumbnails(photos);
    picturesContainer.addEventListener('click', onPicturesContainerClick);
  })
  .catch((err) => {
    showAlert(err.message);
  });
