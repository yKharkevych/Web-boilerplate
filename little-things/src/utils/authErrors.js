export function getAuthErrorMessage(code) {
    const messages = {
        'auth/email-already-in-use':
            'Акаунт із такою електронною поштою вже існує.',

        'auth/invalid-email':
            'Некоректна електронна пошта.',

        'auth/invalid-credential':
            'Неправильна електронна пошта або пароль.',

        'auth/wrong-password':
            'Неправильна електронна пошта або пароль.',

        'auth/user-not-found':
            'Неправильна електронна пошта або пароль.',

        'auth/weak-password':
            'Пароль недостатньо надійний.',

        'auth/too-many-requests':
            'Забагато спроб. Спробуйте пізніше.',

        'auth/network-request-failed':
            'Помилка з’єднання. Перевірте інтернет.',

        'auth/popup-closed-by-user':
            'Вікно авторизації було закрито.',

        'auth/popup-blocked':
            'Браузер заблокував вікно авторизації.'
    }

    return messages[code] || 'Виникла помилка. Спробуйте ще раз.'
}