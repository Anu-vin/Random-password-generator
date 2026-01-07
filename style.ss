/* Core Styling */
body {
    background-color: #6a30d1;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    font-family: 'Segoe UI', sans-serif;
}

.password-card {
    background-color: #1e224f;
    padding: 30px;
    border-radius: 25px;
    width: 90%;
    max-width: 380px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
    color: white;
}

h2 {
    text-align: center;
    margin-bottom: 25px;
}

/* Password Display Box */
.result-container {
    background-color: #13152d;
    padding: 12px 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    border-radius: 4px;
    min-height: 25px;
}

#result {
    word-break: break-all;
    font-size: 1.2rem;
    color: #00ffc3; /* A bright color for the actual password */
}

.clipboard-btn {
    background: white;
    border: none;
    padding: 5px;
    cursor: pointer;
    border-radius: 4px;
}

/* Form Settings */
.setting {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 15px 0;
}

input[type="number"], input[type="text"] {
    width: 80px;
    padding: 5px;
    border-radius: 4px;
    border: none;
}

input[type="checkbox"] {
    width: 20px;
    height: 20px;
    accent-color: #3b82f6;
}

/* Button */
.btn-generate {
    display: block;
    width: 80%;
    margin: 25px auto 0;
    padding: 12px;
    background-color: #3b4ab0;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 1.1rem;
    cursor: pointer;
}

.btn-generate:hover { background-color: #4a5ccf; }