let lastSemesterPage = 'home';
let selectedYear = '2023';

function showView(viewId) {
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.remove('active'));

    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }
    window.scrollTo(0, 0);
}

// STEP 1: Jab user Semester select kare (e.g. Semester 1)
function selectSemester(semId) {
    lastSemesterPage = semId; // Semester ID save kar li (e.g. 'semester1')
    showView('years');        // Ab Year wala section dikhao
}

// STEP 2: Jab user Year select kare (e.g. 2023)
function selectYear(year) {
    selectedYear = year;       // Year save kar liya
    showView(lastSemesterPage); // Wapas usi semester wale subjects par bhejo
}

function goBackFromDownload() {
    showView(lastSemesterPage);
}

// STEP 3: Download Link Generator
function showDownload(subjectName, pdfFileName) {
    document.getElementById('selected-subject').innerText = subjectName;
    
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        // Path: mca/2023/semester1/file.pdf
        const filePath = "mca/" + lastSemesterPage + "/" + selectedYear + "/" + pdfFileName;
        
        downloadBtn.href = filePath;
        downloadBtn.setAttribute('download', pdfFileName);
        
        console.log("Path Generated: " + filePath);
    }
    showView('download');
}

function toggleSupport() {
    const modal = document.getElementById('support-modal');
    const overlay = document.getElementById('support-overlay');
    if(modal && overlay) {
        modal.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}