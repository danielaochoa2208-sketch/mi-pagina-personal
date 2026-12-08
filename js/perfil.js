// ELEMENTO DE LA FOTOGRAFÍA

const profilePhoto = document.querySelector('.profile-photo');

const photoHint = document.querySelector('.photo-hint');


// COMPROBAR SI LA FOTO CARGA

profilePhoto.addEventListener('error', () => {

    photoHint.textContent = 'Agrega tu fotografía en la carpeta img.';

});