document.addEventListener("DOMContentLoaded", () => {
    // MỐC THỜI GIAN: 02:00 sáng ngày 11/05/2026 (Giờ Việt Nam)
    const matchDate = new Date("May 11, 2026 02:00:00").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const diff = matchDate - now;

        if (diff <= 0) {
            document.getElementById("countdown-timer").innerHTML = 
                "<h3 style='color: white; width:100%'>TRẬN ĐẤU ĐANG DIỄN RA!</h3>";
            return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = d.toString().padStart(2, '0');
        document.getElementById("hours").innerText = h.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = m.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = s.toString().padStart(2, '0');
    };

    setInterval(updateCountdown, 1000);
    updateCountdown();
});