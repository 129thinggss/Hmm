const slides = document.querySelectorAll(".slide");
const slidesWrap = document.getElementById("slides");
const videos = document.querySelectorAll("video");

let currentIndex = 0;
let isAnimating = false;
const total = slides.length;

// 슬라이드 상태 업데이트
function updateActiveSlide() {
  slides.forEach((slide, index) => {
    slide.classList.toggle("is-active", index === currentIndex);
  });
}

// 슬라이드 이동
function updateSlide() {
  isAnimating = true;

  slidesWrap.style.transform = `translate3d(0, -${currentIndex * 100}vh, 0)`;
  updateActiveSlide();

  // 모든 영상 정지
  videos.forEach((video) => video.pause());

  // 현재 슬라이드 영상 재생
  const currentVideo = slides[currentIndex].querySelector("video");
  if (currentVideo) {
    currentVideo.currentTime = 0;
    currentVideo.play();
  }

  setTimeout(() => {
    isAnimating = false;
  }, 780);
}

// 키보드 제어
window.addEventListener("keydown", (e) => {
  if (isAnimating) return;

  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    // 🔁 마지막 → 처음
    currentIndex = (currentIndex + 1) % total;
    updateSlide();
  }

  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + total) % total;
    updateSlide();
  }
});

// 초기 상태
updateActiveSlide();
updateSlide();
