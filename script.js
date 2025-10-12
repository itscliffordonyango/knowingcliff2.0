<!-- Gallery Modal -->
<div id="galleryModal" class="fixed inset-0 bg-black bg-opacity-90 hidden flex items-center justify-center z-50">
  <button id="closeGallery" class="absolute top-6 right-8 text-white text-3xl font-bold">&times;</button>
  <button id="prevImage" class="absolute left-6 text-white text-4xl font-bold">&#10094;</button>
  <img id="galleryImage" src="" class="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg transition-all duration-300">
  <button id="nextImage" class="absolute right-6 text-white text-4xl font-bold">&#10095;</button>
</div>

<script>
let currentImages = [];
let currentIndex = 0;

function openGallery(images) {
    currentImages = images;
    currentIndex = 0;
    const modal = document.getElementById('galleryModal');
    const image = document.getElementById('galleryImage');
    image.src = currentImages[currentIndex];
    modal.classList.remove('hidden');
}

function closeGallery() {
    document.getElementById('galleryModal').classList.add('hidden');
}

function showNext() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    document.getElementById('galleryImage').src = currentImages[currentIndex];
}

function showPrev() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    document.getElementById('galleryImage').src = currentImages[currentIndex];
}

// Event listeners
document.getElementById('closeGallery').addEventListener('click', closeGallery);
document.getElementById('nextImage').addEventListener('click', showNext);
document.getElementById('prevImage').addEventListener('click', showPrev);

// Close modal when clicking outside the image
document.getElementById('galleryModal').addEventListener('click', (e) => {
    if (e.target.id === 'galleryModal') closeGallery();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const modalVisible = !document.getElementById('galleryModal').classList.contains('hidden');
    if (!modalVisible) return;
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'Escape') closeGallery();
});
</script>
