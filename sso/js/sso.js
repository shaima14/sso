document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');

    loginBtn.addEventListener('click', () => {
        const redirectURL = 'https://www.nal.gov.sa/login';
        alert('سيتم تحويلك إلى منصة النفاذ الوطني الموحد');
        window.location.href = redirectURL;
    });
});
