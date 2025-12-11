const shareBtn   = document.getElementById('share-btn');
const sharePopup = document.getElementById('share-popup');

if (shareBtn && sharePopup) {
    shareBtn.addEventListener('click', function (e) {
        e.preventDefault();
        sharePopup.classList.toggle('active');
    });
}
