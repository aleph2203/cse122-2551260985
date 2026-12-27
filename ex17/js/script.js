const registerForm = document.getElementById('register-form');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const submitMessage = document.getElementById('submit-message');

function showFeedback(input, message, isValid) {
    const feedback = document.getElementById(`${input.id}-message`);

    input.classList.remove('loi', 'ok');
    feedback.classList.remove('loi', 'ok');

    if (isValid) {
        input.classList.add('ok');
        feedback.classList.add('ok');
        feedback.textContent = '✓ Hợp lệ';
    } else {
        input.classList.add('loi');
        feedback.classList.add('loi');
        feedback.textContent = `✗ ${message}`;
    }

    input.setAttribute('aria-invalid', String(!isValid));
    return isValid;
}

function validateFullName() {
    const fullName = fullNameInput.value.trim();

    if (fullName.length === 0) {
        return showFeedback(fullNameInput, 'Họ và tên không được để trống', false);
    }

    if (fullName.length < 2) {
        return showFeedback(fullNameInput, 'Họ và tên phải có ít nhất 2 ký tự', false);
    }

    return showFeedback(fullNameInput, '', true);
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.length === 0) {
        return showFeedback(emailInput, 'Email không được để trống', false);
    }

    if (!emailPattern.test(email)) {
        return showFeedback(emailInput, 'Email không hợp lệ (thiếu tên miền hoặc sai định dạng)', false);
    }

    return showFeedback(emailInput, '', true);
}

function validatePassword() {
    const password = passwordInput.value;

    if (password.length < 6) {
        return showFeedback(passwordInput, 'Mật khẩu phải có ít nhất 6 ký tự', false);
    }

    return showFeedback(passwordInput, '', true);
}

function validateConfirmPassword() {
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword.length === 0) {
        return showFeedback(confirmPasswordInput, 'Vui lòng xác nhận mật khẩu', false);
    }

    if (confirmPassword !== passwordInput.value) {
        return showFeedback(confirmPasswordInput, 'Mật khẩu xác nhận không khớp', false);
    }

    return showFeedback(confirmPasswordInput, '', true);
}

function validateForm() {
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    return isFullNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid;
}

fullNameInput.addEventListener('input', validateFullName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
    validatePassword();
    if (confirmPasswordInput.value.length > 0) {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const isFormValid = validateForm();

    if (isFormValid) {
        submitMessage.textContent = '✓ Đăng ký thành công!';
        submitMessage.className = 'submit-message success';
    } else {
        submitMessage.textContent = '✗ Vui lòng kiểm tra lại các thông tin chưa hợp lệ.';
        submitMessage.className = 'submit-message error';
    }
});

// Hien thi trang thai kiem tra ban dau theo du lieu mau trong de bai.
validateForm();
