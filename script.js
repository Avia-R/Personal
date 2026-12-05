const days = 24;

const daysArray = [
    5, 14, 6, 4, 17, 22, 7, 23, 1, 20, 2, 18,
    10, 21, 24, 11, 16, 9, 15, 19, 12, 3, 13, 8
];

const grid = document.getElementById('grid');

const doorcontent = [
    "css/days/day1.png",   //1
    null, //"css/days/dayx.png",//2
    null, //"css/days/day2.png",//3
    null, //"css/days/dayh2.png", //4
    null, //"css/days/bunkittyheart.png", //5
    null, //"css/days/dayc.png,"// 6
    null,                    // 7
    null, //"css/days/dayy.png", // 8
    null,                    // 9
    null, //"css/days/dayh.png", // 10
    null, //"css/days/dayg.png", // 11
    null, //a drawing // 12
    null,                    // 13
    null,                    // 14
    null,                    // 15
    null,                    // 16
    null,                    // 17
    null,                    // 18
    null,                    // 19
    null,                    // 20
    null,                    // 21
    null,                    // 22
    null,                    // 23
    null                     // 24
];
daysArray.forEach(day => {
    const item = document.createElement('div');
    item.classList.add('day');

    const label = document.createElement('label');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const door = document.createElement('div');
    door.classList.add('door');

    const front = document.createElement('div');
    front.classList.add('front');
    front.textContent = day;

    const back = document.createElement('div');
    back.classList.add('back');
    
    const picture = document.createElement('img');
    picture.classList.add('picture');
    picture.src = picture.src = doorcontent[day - 1] || "css/questionmark.jpg";
    
    door.append(front, back);
    label.append(checkbox, door,picture);
    item.appendChild(label);

    grid.appendChild(item);
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.getElementById('close-lightbox');

document.querySelectorAll('.picture').forEach(picture => {

    picture.addEventListener('click', () => {
        lightboxImg.src = picture.src;
        lightbox.style.display = 'flex';
    });

});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }
});cc
