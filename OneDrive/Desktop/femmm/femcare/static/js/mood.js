function sendMood(mood) {
    fetch("/mood_check", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ mood: mood })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText = data.tip;
    });
}
