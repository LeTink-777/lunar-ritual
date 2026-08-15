'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Check, Moon as MoonIcon, Sparkles, ArrowRight, Wallet } from 'lucide-react';
import { Moon } from '@/components/Moon';
import {
  PLANS,
  STORAGE_KEY,
  getPhase,
  illumination,
  moonAge,
  parseDate,
  SITE,
  type Phase,
} from '@/lib/content';
import type { PlanId, UserData } from '@/lib/types';

// Сколько дней календаря открывает каждый тариф.
const DAYS = [1, 7, 30];

export default function ResultPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [paying, setPaying] = useState<PlanId | null>(null);
  const [payError, setPayError] = useState('');

  useEffect(() => {
    let data: UserData = {};
    try {
      data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as UserData;
    } catch {
      data = {};
    }
    if (!data.email) {
      router.replace('/');
      return;
    }
    const d = parseDate(data.date);
    setUser(data);
    setDate(d);
    setPhase(getPhase(d));
  }, [router]);

  const pay = async (plan: PlanId) => {
    if (!user) return;
    setPaying(plan);
    setPayError('');
    localStorage.setItem('selected_plan', plan);
    try {
      const res = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, userData: user }),
      });
      const data = await res.json();
      if (data?.confirmationUrl) {
        window.location.href = data.confirmationUrl;
        return;
      }
      setPayError(data?.error || 'Не удалось создать платёж. Попробуйте ещё раз.');
    } catch {
      setPayError('Сервис оплаты временно недоступен. Попробуйте через минуту.');
    }
    setPaying(null);
  };

  if (!user || !date || !phase) {
    return (
      <main className="shell" style={{ padding: '120px 20px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Определяем фазу луны...</p>
      </main>
    );
  }

  const days = Array.from({ length: 28 }, (_, i) => {
    const d = new Date(date.getTime() + i * 86400000);
    return { d, phase: getPhase(d) };
  });

  return (
    <>
      <main className="shell" style={{ paddingTop: 48 }}>
        <motion.section
          className="moon-wrap"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Moon illum={illumination(date)} waxing={moonAge(date) < 14.765} />
          <p className="moon-date">
            {date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <h1 className="moon-name">{phase.name}</h1>
          <p className="moon-short">{phase.short}</p>
          <span className="ritual-name">
            <Sparkles size={15} strokeWidth={1.8} />
            {phase.ritualName}
          </span>
        </motion.section>

        <div className="rule">
          <MoonIcon size={17} strokeWidth={1.6} />
        </div>

        <section className="narrow">
          <div className="info-card">
            <h3>
              <Wallet size={17} strokeWidth={1.8} />
              Первый шаг ритуала
            </h3>
            <p>{phase.firstStep}</p>
          </div>

          <div className="lock-stack">
            <div className="lock-veil">
              <Lock size={26} strokeWidth={1.6} color="var(--accent)" />
              <h3>Ритуал открыт наполовину</h3>
              <p>
                Полные шаги ритуала, аффирмации фазы, чего избегать сегодня и календарь
                вперёд — в тарифах ниже.
              </p>
            </div>

            <div className="locked-blur" aria-hidden="true">
              <div className="info-card">
                <h3>
                  <Sparkles size={17} strokeWidth={1.8} />
                  Полный ритуал
                </h3>
                <p>{phase.fullRitual}</p>
              </div>
              <div className="info-card">
                <h3>
                  <Sparkles size={17} strokeWidth={1.8} />
                  Аффирмации фазы
                </h3>
                <p>{phase.affirmations}</p>
              </div>
              <div className="info-card">
                <h3>
                  <Sparkles size={17} strokeWidth={1.8} />
                  Чего избегать сегодня
                </h3>
                <p>{phase.avoid}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="rule">
          <MoonIcon size={17} strokeWidth={1.6} />
        </div>

        <section>
          <h2 className="section-title">Лунный календарь</h2>
          <p className="section-lead">
            Выберите, на сколько дней вперёд открыть ритуалы. Сегодняшний день отмечен
            золотом.
          </p>

          <div className="calendar">
            {days.map(({ d, phase: p }, i) => (
              <div
                className="cal-day"
                key={i}
                data-in={i === 0 ? 'true' : 'false'}
                data-today={i === 0 ? 'true' : 'false'}
                title={`${d.toLocaleDateString('ru-RU')} — ${p.name}`}
              >
                <span className="cal-moon" />
                {d.getDate()}
              </div>
            ))}
          </div>

          <div className="tiers">
            {PLANS.map((plan, index) => {
              const discount = Math.round((1 - plan.price / plan.oldPrice) * 100);
              return (
                <div
                  key={plan.id}
                  className="tier"
                  data-featured={plan.featured ? 'true' : 'false'}
                >
                  {plan.featured ? <span className="tier-badge">Выбор большинства</span> : null}

                  <div className="tier-moons" aria-hidden="true">
                    {Array.from({ length: 8 }, (_, i) => (
                      <i
                        key={i}
                        data-on={i < Math.min(8, Math.ceil(DAYS[index] / 4)) ? 'true' : 'false'}
                      />
                    ))}
                  </div>

                  <h3>{plan.name}</h3>
                  <p className="tier-tagline">{plan.tagline}</p>

                  <div className="tier-price">
                    <span className="now">{plan.price} ₽</span>
                    <span className="was">{plan.oldPrice} ₽</span>
                    <span className="off">−{discount}%</span>
                  </div>

                  <ul className="tier-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Check size={15} strokeWidth={2.3} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="tier-cta"
                    disabled={paying !== null}
                    onClick={() => pay(plan.id)}
                  >
                    {paying === plan.id ? (
                      'Открываем оплату...'
                    ) : (
                      <>
                        Открыть ритуалы
                        <ArrowRight size={16} strokeWidth={2} />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {payError ? (
            <p className="field-error" style={{ textAlign: 'center', marginTop: 20 }}>
              {payError}
            </p>
          ) : null}

          <p
            style={{
              textAlign: 'center',
              marginTop: 26,
              fontSize: 13.5,
              color: 'var(--text-secondary)',
            }}
          >
            Оплата через ЮKassa. Доступны карты, СБП, кошельки и рассрочка.
            <br />
            Ритуал открывается сразу после оплаты и дублируется на почту.
          </p>
        </section>
      </main>

      <footer className="site-foot shell">
        <p>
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
