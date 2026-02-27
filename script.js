async function getSuggestion() {
    const food = document.getElementById("foodInput").value;

    const response = await fetch("/suggest", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ food })
    });

    const data = await response.json();
    document.getElementById("result").innerText = data.suggestion;
}