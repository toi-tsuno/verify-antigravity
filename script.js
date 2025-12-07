function updateTime() {
    const timeDisplay = document.getElementById('time-display');
    const dateDisplay = document.getElementById('date-display');

    const now = new Date();

    // Format time as HH:MM:SS
    const timeString = now.toLocaleTimeString('ja-JP', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    // Format date as YYYY年MM月DD日 (Wait, user prompt was Japanese, let's make it international standard or Japanese standard)
    // Actually, "Hello! World" suggests English, but user prompt is in Japanese. 
    // Let's do a nice readable date format.
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('ja-JP', dateOptions);

    timeDisplay.textContent = timeString;
    dateDisplay.textContent = dateString;
}

// Update immediately, then every second
updateTime();
setInterval(updateTime, 1000);

// Add a subtle parallax effect based on mouse movement
document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;

    document.querySelector('.container').style.transform = `translateX(${x}px) translateY(${y}px)`;
});
