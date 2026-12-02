import { useState } from 'react'
import '../styles/AuthPage.scss'
import { auth } from '../services/firebase'
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth'
import { getAuthErrorMessage } from '../utils/authErrors'

function AuthPage() {
    const [isRegister, setIsRegister] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (loading) return
        setError('')

        if (!email.trim()) {
            setError('Введіть електронну пошту.')
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError('Введіть коректну електронну пошту.')
            return
        }

        if (!password) {
            setError('Введіть пароль.')
            return
        }

        if (isRegister) {
            if( name.trim().length < 2 || !/^\p{L}+(?:[ ’'-]\p{L}+)*$/u.test(name.trim())) {
                setError('Ім\'я повинно містити не менше 2 символів та складатися лише з літер, пробілів, апострофів та дефісів.')
                return
            }

            if (password.length < 8) {
                setError('Пароль повинен містити щонайменше 8 символів.')
                return
            }

            if (password !== confirmPassword) {
                setError('Паролі не збігаються.')
                return
            }
        }

        setLoading(true)
        try {
            if (isRegister) {
                const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password)

                await updateProfile(userCredential.user, {displayName: name.trim()})
            } else {
                await signInWithEmailAndPassword(auth, email.trim(), password)
            }
        } catch (error) {
            setError(getAuthErrorMessage(error.code))
        } finally {
            setLoading(false)
        }
    }

    async function handleGoogleSignIn() {
        if (loading) return

        setError('')
        setLoading(true)

        try {
            const provider = new GoogleAuthProvider()

            provider.setCustomParameters({
                prompt: 'select_account'
            })

            await signInWithPopup(auth, provider)

        } catch (error) {
            setError(getAuthErrorMessage(error.code))
        } finally {
            setLoading(false)
        }
    }

    function toggleAuthMode() {
        setIsRegister(prev => !prev)
        setError('')
        setPassword('')
        setConfirmPassword('')
    }

    return (
        <div className="auth-page">
            <div className="auth-visual">
                <h1>Welcome to Little Things ♡</h1>

                <div className="auth-photos">
                    <div className="photo">
                        <img
                            src={`${import.meta.env.BASE_URL}images/auth/photo1.jpg`}
                            alt="Подорож до моря"
                        />
                    </div>

                    <div className="photo">
                        <img
                            src={`${import.meta.env.BASE_URL}images/auth/photo2.jpg`}
                            alt="Весняна прогулянка"
                        />
                    </div>

                    <div className="photo">
                        <img
                            src={`${import.meta.env.BASE_URL}images/auth/photo3.jpg`}
                            alt="улюблена книжка"
                        />
                    </div>
                </div>

                <p>З маленьких моментів складається велика історія</p>
            </div>

            <div className="auth-content">
                <h2 className="auth-title">
                    {isRegister ? 'Реєстрація' : 'Вхід'}
                </h2>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>

                    {isRegister && (
                        <div className="form-field">
                            <label htmlFor="name">Ім'я</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <div className="form-field">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="password">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {isRegister && (
                        <div className="form-field">
                            <label htmlFor="confirmPassword">
                                Підтвердження пароля
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    {error && (
                        <p className="auth-error" role="alert">{error}</p>
                    )}

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading
                            ? 'Зачекайте...'
                            : isRegister
                                ? 'Зареєструватися'
                                : 'Увійти'}
                    </button>
                </form>

                <div className="auth-alternative">
                    <div className="auth-divider">
                        <span>або</span>
                    </div>

                    <button
                        className="auth-google"
                        type="button"
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                    >
                        <img
                            className="google-icon"
                            src={`${import.meta.env.BASE_URL}images/icons/google.svg`}
                            alt=""
                        />

                        Продовжити з Google
                    </button>
                </div>

                <div className="auth-switch">
                    <p>
                        {isRegister
                            ? 'Вже маєш акаунт?'
                            : 'Ще немає акаунта?'}
                    </p>

                    <button type="button" onClick={toggleAuthMode} disabled={loading}>
                        {isRegister ? 'Увійти' : 'Зареєструватися'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AuthPage