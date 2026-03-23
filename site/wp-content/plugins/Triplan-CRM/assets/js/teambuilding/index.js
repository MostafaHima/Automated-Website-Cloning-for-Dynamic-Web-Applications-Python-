var size = 1.3;
if(window.innerWidth > 768){
    size = 3.2;
}
document.addEventListener("DOMContentLoaded", () => {
        const checkSwiperReady = setInterval(() => {
        
            const swiperContainer = document.querySelector("#activities-carousel");
            const swiperEl = swiperContainer.querySelector(".swiper");
            if (!swiperEl || !swiperEl.swiper) return;
        
            // ✅ Swiper is ready — now modify it
            const swiperInstance = swiperEl.swiper;
            swiperInstance.params.slidesPerView = size;
            swiperInstance.update();
        
            // ✅ Stop checking
            clearInterval(checkSwiperReady);
          }, 100); // Try every 100ms
});