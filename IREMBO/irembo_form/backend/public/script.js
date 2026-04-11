document.getElementById('iremboForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
        const response = await fetch('/api/data', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok) {
            document.getElementById('response').innerHTML = '<p style="color: green;">Form submitted successfully!</p>';
            e.target.reset();
        } else {
            document.getElementById('response').innerHTML = '<p style="color: red;">Error submitting form.</p>';
        }
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('response').innerHTML = '<p style="color: red;">Network error. Please try again.</p>';
    }
});

// Optional: Test connection on page load
window.addEventListener('load', async () => {
    try {
        const response = await fetch('/api/hello');
        const data = await response.json();
        console.log('Backend connection test:', data.message);
    } catch (error) {
        console.error('Backend connection failed:', error);
    }
});