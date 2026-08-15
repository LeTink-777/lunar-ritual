'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Moon as MoonIcon, Sparkles, ArrowRight } from 'lucide-react';
import { Moon } from '@/components/Moon';
import { getPhase, illumination, moonAge, STORAGE_KEY, SITE } from '@/lib/content';

export default function HomePage() {
  const router = useRouter();
  const [now, setNow] = useState<Date | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Дата берётся на клиенте: фаза должна соответствовать «сегодня» у пользователя.
  useEffect(() => {
    setNow(new Date());
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      setError('Укажите корректный e-mail — на него придёт ритуал.');
      return;
    }
    setError('');
    setBusy(true);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: new Date().toISOString(),
        email: email.trim(),
        name: name.trim() || 'Клиент',
      })
    );
    router.push('/result');
  };

  const phase = now ? getPhase(now) : null;
  const illum = now ? illumination(now) : 0;
  const waxing = now ? moonAge(now) < 14.765 : true;

  return (
    <>
      <main className="shell">
        <section className="hero">
          <span className="hero-mark">
            <MoonIcon size={14} strokeWidth={1.8} />
            Обновляется каждый день
          </span>
          <h1>Лунный ритуал на сегодня — деньги в нужный момент</h1>
          <p className="hero-sub">
            У каждой фазы луны свой денежный ритуал. Фаза считается астрономически на
            текущую дату, поэтому ритуал меняется каждый день.
          </p>
        </section>

        <section className="narrow">
          <div className="moon-wrap">
            {now && phase ? (
              <>
                <Moon illum={illum} waxing={waxing} />
                <p className="moon-date">
                  Сегодня,{' '}
                  {now.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
                </p>
                <h2 className="moon-name">{phase.name}</h2>
                <p className="moon-short">{phase.short}</p>
                <span className="ritual-name">
                  <Sparkles size={15} strokeWidth={1.8} />
                  Ритуал дня: {phase.ritualName}
                </span>
              </>
            ) : (
              <p style={{ color: 'var(--text-secondary)', padding: '60px 0' }}>
                Определяем фазу луны...
              </p>
            )}
          </div>
        </section>

        <section className="narrow" id="form" style={{ marginTop: 34 }}>
          <form className="form-card" onSubmit={submit}>
            <div className="field">
              <label htmlFor="name">Имя</label>
              <input
                id="name"
                type="text"
                placeholder="Как к вам обращаться"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
              />
            </div>

            <div className="field">
              <label htmlFor="email">E-mail для ритуала</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {error ? <p className="field-error">{error}</p> : null}

            <button className="btn-primary" type="submit" disabled={busy}>
              <MoonIcon size={18} strokeWidth={1.8} />
              {busy ? 'Открываем ритуал...' : 'Получить ритуал дня'}
            </button>

            <p className="consent">
              Нажимая кнопку, вы соглашаетесь с{' '}
              <Link href="/privacy">политикой конфиденциальности</Link> и{' '}
              <Link href="/offer">условиями оферты</Link>.
            </p>
          </form>
        </section>

        <div className="rule">
          <MoonIcon size={17} strokeWidth={1.6} />
        </div>

        <section className="narrow">
          <h2 className="section-title">Как это работает</h2>
          <p className="section-lead">
            Фаза луны рассчитывается по астрономической формуле на текущую дату — так же,
            как в лунных календарях.
          </p>

          <div style={{ marginTop: 26 }}>
            <div className="faq-item">
              <h3>Почему ритуал меняется каждый день?</h3>
              <p>
                Потому что меняется фаза. Лунный цикл длится 29,5 суток и делится на восемь
                фаз, у каждой свой ритуал: новолуние — для намерений, полнолуние — для
                получения, убывающая — для закрытия долгов.
              </p>
            </div>
            <div className="faq-item">
              <h3>Что я получу бесплатно?</h3>
              <p>
                Текущую фазу, название ритуала и его первый шаг. Полный ритуал, аффирмации и
                список того, чего избегать, открываются в платных тарифах.
              </p>
            </div>
            <div className="faq-item">
              <h3>Это гарантия дохода?</h3>
              <p>
                Нет. Материал развлекательный и не является финансовой рекомендацией.
                Практическая польза ритуалов — в регулярном внимании к своим деньгам.
              </p>
            </div>
          </div>
        </section>

        <section className="narrow" style={{ marginTop: 48, textAlign: 'center' }}>
          <a className="btn-primary" href="#form" style={{ maxWidth: 380, margin: '0 auto' }}>
            Получить ритуал дня
            <ArrowRight size={18} strokeWidth={1.8} />
          </a>
        </section>
      </main>

      <footer className="site-foot shell">
        <p>
          <Link href="/blog">Блог</Link>
          <Link href="/privacy">Политика конфиденциальности</Link>
          <Link href="/offer">Публичная оферта</Link>
        </p>
        <p>
          Евдокимов Даниил Владимирович · ИНН 381928138362 · Самозанятый
          <br />
          danyavdkmvv3@gmail.com · @dvdkmv
        </p>
        <p className="disclaimer">
          {SITE.name} — развлекательный сервис. Материалы не являются финансовой
          рекомендацией.
        </p>
      </footer>
    </>
  );
}
