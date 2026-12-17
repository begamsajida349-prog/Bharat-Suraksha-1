<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bharat Suraksha - Emergency & Blood Donor Network</title>

    <!-- Firebase App & Database CDN -->
    <script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/9.22.1/firebase-database-compat.js"></script>

    <!-- Separate Blood Bank / XML Module -->
    <script src="bloodbank.js" defer></script>

    <style>
        :root {
            --bg-color: #f4f4f4;
            --box-bg: #ffffff;
            --text-color: #333333;
            --border-color: #ddd;
            --info-bg: #f9f9f9;
        }

        .dark-mode {
            --bg-color: #121212;
            --box-bg: #1e1e1e;
            --text-color: #e0e0e0;
            --border-color: #333;
            --info-bg: #252525;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: var(--bg-color);
            color: var(--text-color);
            padding: 20px;
            display: flex;
            justify-content: center;
            transition: background 0.3s, color 0.3s;
            margin: 0;
        }

        .main-box {
            background: var(--box-bg);
            padding: 25px;
            border-radius: 20px;
            width: 100%;
            max-width: 480px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            text-align: center;
            transition: background 0.3s, color 0.3s;
        }

        .top-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 12px;
            color: #666;
            margin-bottom: 15px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 8px;
        }
        .dark-mode .top-header { color: #aaa; }

        .dark-toggle {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 12px;
            color: var(--text-color);
            padding: 5px 10px;
            border-radius: 6px;
            transition: background 0.2s;
        }
        .dark-toggle:hover { background: rgba(0,0,0,0.05); }
        .dark-mode .dark-toggle:hover { background: rgba(255,255,255,0.1); }

        .logo { width: 80px; height: 80px; margin-bottom: 5px; }
        h1 { color: #d32f2f; margin: 5px 0; font-size: 22px; }
        .sub-title { font-size: 12px; color: #666; margin-bottom: 15px; }
        .dark-mode .sub-title { color: #aaa; }

        .creator-section {
            background: #ffebee;
            color: #333;
            padding: 12px;
            border-radius: 12px;
            margin-bottom: 15px;
            border-left: 6px solid #d32f2f;
            text-align: left;
            font-size: 13px;
            box-shadow: 0 2px 5px rgba(211,47,47,0.1);
        }
        .dark-mode .creator-section { background: #2c1a1a; color: #f0f0f0; }

        .status-banner {
            background: #e8f5e9;
            color: #1b5e20;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 12px;
            border-left: 5px solid #2e7d32;
            text-align: left;
            font-size: 11px;
            line-height: 1.45;
        }
        .dark-mode .status-banner { background: #142918; color: #a5d6a7; }

        .disclaimer-box {
            background: #fff3cd;
            color: #856404;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 15px;
            border-left: 5px solid #ffc107;
            text-align: left;
            font-size: 11px;
            line-height: 1.4;
        }
        .dark-mode .disclaimer-box { background: #332b12; color: #ffecb5; }

        .safety-highlight {
            background: #fce4ec;
            color: #880e4f;
            padding: 12px;
            border-radius: 10px;
            margin-bottom: 12px;
            border-left: 5px solid #c2185b;
            text-align: left;
            font-size: 12px;
            line-height: 1.5;
        }
        .dark-mode .safety-highlight { background: #311320; color: #f8bbd0; }

        .donor-eligibility-box {
            background: #e3f2fd;
            color: #0d47a1;
            padding: 12px;
            border-radius: 10px;
            margin-bottom: 12px;
            border-left: 5px solid #1976d2;
            text-align: left;
            font-size: 12px;
            line-height: 1.5;
        }
        .dark-mode .donor-eligibility-box { background: #102030; color: #bbdefb; }

        .btn-sos {
            background: #d32f2f;
            color: white;
            padding: 15px;
            border-radius: 50%;
            border: none;
            width: 130px;
            height: 130px;
            cursor: pointer;
            font-weight: bold;
            margin: 10px auto;
            display: block;
            font-size: 20px;
            box-shadow: 0 4px 15px rgba(211,47,47,0.3);
            transition: transform 0.2s;
        }
        .btn-sos:active { transform: scale(0.95); }

        .section-title {
            font-weight: bold;
            margin-top: 15px;
            display: block;
            margin-bottom: 5px;
            text-align: left;
            color: var(--text-color);
        }

        .emergency-grid { display: flex; flex-direction: column; gap: 8px; }
        .btn-call {
            background: #2e7d32;
            color: white;
            padding: 12px;
            border-radius: 8px;
            text-decoration: none;
            display: block;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
            transition: opacity 0.2s;
        }
        .btn-call:hover { opacity: 0.9; }

        .info-box {
            background: var(--info-bg);
            padding: 12px;
            border-radius: 12px;
            margin-top: 10px;
            border: 1px solid var(--border-color);
            text-align: left;
            font-size: 13px;
            transition: background 0.3s, border 0.3s;
        }

        select, input {
            width: 100%;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: var(--box-bg);
            color: var(--text-color);
            font-size: 14px;
            margin-bottom: 8px;
            box-sizing: border-box;
            outline: none;
            transition: border 0.2s;
        }
        select:focus, input:focus { border-color: #d32f2f; }

        .field-label {
            font-size: 12px;
            font-weight: bold;
            display: block;
            margin-bottom: 4px;
            opacity: 0.9;
        }

        .checkbox-container {
            font-size: 11px;
            text-align: left;
            margin-bottom: 8px;
            color: var(--text-color);
            display: flex;
            align-items: flex-start;
            gap: 5px;
            cursor: pointer;
        }

        .donor-card {
            background: var(--box-bg);
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 8px;
            border: 1px solid var(--border-color);
            border-left: 4px solid #d32f2f;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            transition: background 0.3s, border 0.3s;
        }
        .donor-info { font-size: 13px; text-align: left; line-height: 1.45; }

        .donor-actions {
            display: flex;
            flex-direction: column;
            gap: 6px;
            align-items: flex-end;
            flex-shrink: 0;
        }
        .btn-donor-call {
            background: #2e7d32;
            color: white;
            text-decoration: none;
            padding: 7px 11px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: bold;
            display: inline-block;
            text-align: center;
        }
        .btn-donor-call:hover { opacity: 0.9; }

        .badge {
            display: inline-block;
            padding: 2px 7px;
            border-radius: 999px;
            font-size: 10px;
            font-weight: bold;
            margin-left: 4px;
        }
        .badge-ready { background: #e8f5e9; color: #1b5e20; }
        .badge-wait { background: #fff3e0; color: #e65100; }
        .badge-unknown { background: #eceff1; color: #455a64; }
        .dark-mode .badge-ready { background: #1b3820; color: #a5d6a7; }
        .dark-mode .badge-wait { background: #3b2510; color: #ffcc80; }
        .dark-mode .badge-unknown { background: #263238; color: #cfd8dc; }

        .btn-delete {
            background: #ffebee;
            color: #c62828;
            border: none;
            padding: 6px 10px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
            font-size: 11px;
            display: none;
        }
        .dark-mode .btn-delete { background: #3a1c1c; color: #ff8a80; }

        .btn-submit {
            background: #2e7d32;
            color: white;
            border: none;
            padding: 12px;
            border-radius: 8px;
            width: 100%;
            font-weight: bold;
            cursor: pointer;
            font-size: 14px;
            transition: opacity 0.2s;
        }
        .btn-submit:hover { opacity: 0.9; }

        .blood-header { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
        .blood-logo { width: 35px; height: 35px; }
        .admin-panel { margin-top: 10px; text-align: right; }
        .admin-toggle {
            font-size: 11px;
            color: #1976d2;
            cursor: pointer;
            background: none;
            border: none;
            text-decoration: underline;
        }
        .xml-meta { font-size: 11px; opacity: 0.85; margin-bottom: 8px; }
    </style>
</head>
<body>

<div class="main-box">
    <div class="top-header">
        <span>🇮🇳 Bharat Suraksha Portal</span>
        <button class="dark-toggle" onclick="toggleDarkMode()">🌙 Dark Mode</button>
    </div>

    <img src="https://cdn-icons-png.flaticon.com/512/3233/3233405.png" alt="Logo" class="logo">
    <h1>Bharat Suraksha</h1>
    <div class="sub-title">Bharat Suraksha Emergency Helpline & Blood Donor Network</div>

    <div class="creator-section">
        <strong style="color: #c62828; font-size: 14px;">👨‍💻 Project Creator & Developer:</strong><br>
        <span style="font-size: 15px; font-weight: bold;">Abdul Muhid (Raj)</span><br>
        <span style="opacity: 0.85;">Class XII, Ramkamal H.S. School, Kailashahar, Unakoti, Tripura, India.</span>
    </div>

    <div class="status-banner" id="firebaseStatusBanner">
        <strong>✅ Firebase Service Connected:</strong> Project <code>bharat-suraksha-6ef5e</code> is configured.
    </div>

    <div class="disclaimer-box">
        <strong>⚠️ Legal Notice & Disclaimer:</strong><br>
        Bharat Suraksha is solely a communication platform connecting blood donors and recipients. Any medical risk or blood exchange responsibility rests with the user and patient's family. In case of emergency, call <strong>112</strong> directly.
    </div>

    <button class="btn-sos" id="sosBtn">SOS<br><small style="font-size: 10px;">(Call 112)</small></button>

    <label class="section-title">Bharat Suraksha Emergency Services:</label>
    <div class="emergency-grid">
        <a href="tel:112" class="btn-call" style="background: #d32f2f;">🚨 1. Emergency (Police / Fire / Medical): 112</a>
        <a href="tel:102" class="btn-call" style="background: #2e7d32;">🚑 2. Ambulance Service: 102 / 108</a>
        <a href="tel:101" class="btn-call" style="background: #e65100;">🔥 3. Fire Service: 101</a>
        <a href="tel:1930" class="btn-call" style="background: #1976d2;">💻 4. Cyber Crime Helpline: 1930</a>
        <a href="tel:14446" class="btn-call" style="background: #6a1b9a;">🚭 5. Anti-Drug Helpline (NCB): 14446</a>
    </div>

    <label class="section-title">Women & Child Protection:</label>
    <div class="emergency-grid">
        <a href="tel:1098" class="btn-call" style="background: #ad1457;">👧 6. Child Helpline: 1098</a>
        <a href="tel:181" class="btn-call" style="background: #880e4f;">👩 7. Women Helpline: 181</a>
    </div>

    <label class="section-title">Disaster & Citizen Support:</label>
    <div class="emergency-grid">
        <a href="tel:1078" class="btn-call" style="background: #006064;">🌊 8. Disaster Helpline (NDMA): 1078</a>
        <a href="tel:1915" class="btn-call" style="background: #00838f;">📞 9. Consumer Helpline: 1915</a>
    </div>

    <!-- Blood Bank & XML Directory (Powered by bloodbank.js + datafile.xml) -->
    <div class="info-box">
        <div class="blood-header">
            <img src="https://cdn-icons-png.flaticon.com/512/3016/3016608.png" alt="Blood Bank" class="blood-logo">
            <label class="section-title" style="margin-top: 0; color: #c62828;">Bharat Suraksha Blood Bank Directory (XML):</label>
        </div>

        <div style="background: rgba(46, 125, 50, 0.1); color: #2e7d32; padding: 10px; border-radius: 8px; margin-bottom: 10px; font-size: 11px; line-height: 1.5; border-left: 4px solid #2e7d32;">
            ❤️ <strong>Keep <code>datafile.xml</code> in the same folder</strong> to auto-load when hosted/served, or select <code>datafile.xml</code> below.
        </div>

        <label class="field-label" for="xmlFileInput">📂 Select XML File (<code>datafile.xml</code>):</label>
        <input type="file" id="xmlFileInput" accept=".xml,text/xml,application/xml" onchange="handleXmlFileUpload(event)">
        <div class="xml-meta" id="xmlStatusText">Waiting for <code>datafile.xml</code>...</div>

        <select id="xmlStateFilter" onchange="populateXmlDistricts(); renderXmlDirectory();">
            <option value="">-- All States / UTs in XML --</option>
        </select>

        <select id="xmlDistrictFilter" onchange="renderXmlDirectory();">
            <option value="">-- All Districts in XML --</option>
        </select>

        <input type="text" id="xmlSearchInput" oninput="renderXmlDirectory()" placeholder="Search Hospital / Blood Centre / City">

        <div id="xmlDirectoryResults"></div>

        <div class="emergency-grid" style="margin-top: 8px;">
            <a href="https://eraktkosh.mohfw.gov.in/" target="_blank" rel="noopener noreferrer" class="btn-call" style="background: #c62828;">🩸 Official Blood Bank Portal (e-Raktkosh)</a>
            <a href="tel:112" class="btn-call" style="background: #0d47a1;">🚨 Emergency Help (Direct Call 112)</a>
        </div>
    </div>

    <!-- Donor Registration Form -->
    <div class="info-box" style="margin-top: 15px;">
        <label class="section-title" style="margin-top: 0;">🩸 Register as Blood Donor (Bharat Suraksha):</label>

        <div class="safety-highlight">
            <strong>🛡️ Women & Donor Safety Policy:</strong><br>
            Women and all donors may share their number voluntarily. For privacy, numbers are partially masked for regular viewers; misuse or harassment is a punishable offense.
        </div>

        <div class="donor-eligibility-box">
            <strong>📋 Donor Eligibility & Health Guidelines:</strong><br>
            • Age must be 18 years or above.<br>
            • At least 90 days (3 months) should pass since the last blood donation.<br>
            • Do not donate if you have dengue, malaria, jaundice, or any infectious illness.
        </div>

        <input type="text" id="donorName" placeholder="Your Full Name">
        <input type="number" id="donorAge" placeholder="Your Age (Must be 18+)">
        <select id="donorGroup">
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option><option value="A-">A-</option>
            <option value="B+">B+</option><option value="B-">B-</option>
            <option value="O+">O+</option><option value="O-">O-</option>
            <option value="AB+">AB+</option><option value="AB-">AB-</option>
        </select>
        <select id="donorState">
            <option value="">Select State / UT</option>
        </select>
        <input type="text" id="donorCity" placeholder="City / District (e.g., Agartala, Kolkata, Guwahati, Delhi)">

        <label class="field-label" for="lastDonateDate">🩸 Last Donate Date (Optional):</label>
        <input type="date" id="lastDonateDate">

        <input type="tel" id="donorPhone" placeholder="Mobile Number">

        <label class="checkbox-container">
            <input type="checkbox" id="healthConsent" style="width: auto; margin: 0;">
            <span>I am 18 years or older and do not have any infectious diseases.</span>
        </label>

        <label class="checkbox-container">
            <input type="checkbox" id="privacyConsent" style="width: auto; margin: 0;">
            <span>I knowingly consent to share my contact number for emergency blood needs.</span>
        </label>

        <button class="btn-submit" onclick="addDonor()">Add to List</button>
    </div>

    <!-- Donor List & Filters -->
    <label class="section-title">📋 Blood Donors List (Bharat Suraksha):</label>
    <select id="filterState" onchange="applyDonorFilters()" style="margin-bottom: 6px;">
        <option value="">-- All States & UTs --</option>
    </select>

    <select id="filterGroup" onchange="applyDonorFilters()" style="margin-bottom: 6px;">
        <option value="">-- All Blood Groups --</option>
        <option value="A+">A+</option><option value="A-">A-</option>
        <option value="B+">B+</option><option value="B-">B-</option>
        <option value="O+">O+</option><option value="O-">O-</option>
        <option value="AB+">AB+</option><option value="AB-">AB-</option>
    </select>

    <input type="text" id="filterCity" oninput="applyDonorFilters()" placeholder="Search by City / District (Optional)" style="margin-bottom: 10px;">

    <div id="donorsContainer"></div>

    <div class="admin-panel">
        <button class="admin-toggle" onclick="toggleAdminMode()">🔐 Admin Mode (Creator Only)</button>
    </div>

    <label class="section-title">First-Aid Tips:</label>
    <select id="firstAidSelect" onchange="document.getElementById('firstAidResult').innerText = this.value">
        <option value="">-- What to do in an emergency? --</option>
        <option value="Heart Attack: Keep the patient seated calmly and arrange urgent hospital transport.">Heart Attack</option>
        <option value="Bleeding: Press firmly over the wound with a clean cloth.">Bleeding</option>
        <option value="Burns: Cool the burn with running water for 10-15 minutes.">Burns</option>
        <option value="Unconscious: Place the person gently on their side in a recovery position.">Unconscious</option>
        <option value="Snake Bite: Keep the affected limb still and rush to a hospital immediately.">Snake Bite</option>
    </select>
    <p id="firstAidResult" style="color: #d32f2f; font-weight: bold; margin-top: 5px; font-size: 13px;"></p>
</div>

<script>
    const firebaseConfig = {
        apiKey: "AIzaSyCFK1pjgyHzppArPRGQIwU1qToptVbLlDw",
        authDomain: "bharat-suraksha-6ef5e.firebaseapp.com",
        databaseURL: "https://bharat-suraksha-6ef5e-default-rtdb.firebaseio.com",
        projectId: "bharat-suraksha-6ef5e",
        storageBucket: "bharat-suraksha-6ef5e.firebasestorage.app",
        messagingSenderId: "392183886489",
        appId: "1:392183886489:web:3d26875ef44af0f89f7e08",
        measurementId: "G-6HPQ3TGYG2"
    };

    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    const db = firebase.database();

    const indiaStatesAndUTs = [
        "