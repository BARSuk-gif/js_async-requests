const form = document.getElementById('form');
const progress = document.getElementById('progress');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const xhr = new XMLHttpRequest;

    xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
            progress.value = event.loaded / event.total;
        }
    });

    xhr.addEventListener('load', () => {
        if (xhr.status === 201 || xhr.status === 200) {
            alert('Файл успешно загружен!');
        } else {
            alert('Ошибка при загрузке: ' + xhr.status)
        }
    });

    xhr.addEventListener('error', () => {
        alert('Ошибка сети. Попробуйте ещё раз.');
    });

    xhr.open('POST', 'https://students.netoservices.ru/nestjs-backend/upload');
    xhr.send(FormData);  
});
