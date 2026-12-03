import { Mail, MapPin, GraduationCap } from 'lucide-react'
import { Slider } from '../components/Slider'
import '../styles/ContactsPage.scss'

export const ContactsPage = () => {
    return (
        <div className="contacts-page">
            <Slider />
            <h2 className="contacts-title">Контакти</h2>
            <p className="contacts-subtitle">Будемо раді почути твої думки та пропозиції</p>

            <div className="contacts-content">
                <div className="contacts-info">
                    <h3>Про Little Things</h3>
                    <p className="contacts-description">Маленький простір для великих мрій, теплих спогадів та особливих моментів життя. Зберігай важливе, плануй майбутнє та пам'ятай про маленькі радощі.</p>

                    <div className="contacts-details">
                        <div className="contact-item">
                            <Mail size={22} />
                            <div>
                                <h4>Електронна пошта</h4>
                                <p>admin@littlethings.com</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <MapPin size={22} />
                            <div>
                                <h4>Розташування</h4>
                                <p>Київ, вул. Григорія Сковороди, 2</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <GraduationCap size={22} />
                            <div>
                                <h4>Про проєкт</h4>
                                <p>Навчальний проєкт НаУКМА</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contacts-map">
                    <iframe
                        title="Розташування Києво-Могилянської академії"
                        src="https://maps.google.com/maps?q=National+University+of+Kyiv-Mohyla+Academy&z=16&output=embed"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>

            <footer className="contacts-footer">
                Little Things ♡ · 2026
            </footer>
        </div>
    )
}