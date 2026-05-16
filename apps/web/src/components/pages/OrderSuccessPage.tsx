import Link from 'next/link';
import { CheckCircle, Calendar, User, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';

interface OrderSuccessPageProps {
  orderId: string;
}

export default function OrderSuccessPage({ orderId }: OrderSuccessPageProps) {

  const steps = [
    {
      number: 1,
      title: 'Мы позвоним вам в течение часа',
      description: 'Менеджер уточнит детали заказа и ответит на вопросы',
    },
    {
      number: 2,
      title: 'Приедем в назначенное время',
      description: 'Выполним монтаж точно в выбранный вами слот',
    },
    {
      number: 3,
      title: 'Проведём инструктаж',
      description: 'Покажем, как пользоваться кондиционером и пультом',
    },
    {
      number: 4,
      title: 'Оформим гарантию',
      description: 'Выдадим все документы и гарантийный талон',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      <div className="max-w-[600px] mx-auto px-6 py-12">
        {/* Success Icon with Animation */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <CheckCircle className="w-24 h-24 text-[var(--success)] animate-[scale_0.6s_ease-out]" />
            <div className="absolute inset-0 rounded-full bg-[var(--success)] opacity-20 animate-ping" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-[32px] font-bold text-[var(--text-primary)] text-center mb-2">
          Заказ оформлен!
        </h1>
        <p className="text-[18px] text-[var(--text-secondary)] text-center mb-8">
          Номер заказа: <span className="font-semibold text-[var(--text-primary)]">{orderId}</span>
        </p>

        {/* Order Info Card */}
        <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)] mb-8">
          <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-4">
            Детали заказа
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  Монтаж запланирован
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Среда, 21 мая 2026, 10:00–13:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  Ваш менеджер
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Алексей Соколов
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  Телефон менеджера
                </p>
                <a
                  href="tel:+73452123456"
                  className="text-[14px] text-[var(--primary-brand)] hover:underline"
                >
                  +7 (3452) 12-34-56
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[var(--primary-brand)] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-medium text-[var(--text-primary)]">
                  Email для связи
                </p>
                <a
                  href="mailto:zakaz@klimat72.ru"
                  className="text-[14px] text-[var(--primary-brand)] hover:underline"
                >
                  zakaz@klimat72.ru
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[var(--primary-light)] rounded-lg">
            <p className="text-[14px] text-[var(--text-primary)]">
              📧 Подтверждение заказа отправлено на вашу почту
            </p>
          </div>
        </div>

        {/* What's Next Section */}
        <div className="bg-white rounded-xl p-6 border border-[var(--border-color)] shadow-[var(--shadow-card)] mb-8">
          <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-6">
            Что дальше?
          </h2>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-[var(--primary-brand)] text-white flex items-center justify-center font-semibold text-[16px]">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute left-[29px] mt-12 w-0.5 h-6 bg-[var(--border-color)]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/catalog/split">
            <Button variant="primary" size="lg" className="w-full">
              Перейти в каталог
            </Button>
          </Link>
          <a href="tel:+73452123456">
            <Button variant="secondary" size="lg" className="w-full">
              Задать вопрос по заказу
            </Button>
          </a>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-[14px] text-[var(--text-muted)] mb-2">
            Возникли вопросы? Звоните: <a href="tel:+73452123456" className="text-[var(--primary-brand)] hover:underline">+7 (3452) 12-34-56</a>
          </p>
          <p className="text-[12px] text-[var(--text-muted)]">
            Режим работы: пн–вс, 9:00–21:00
          </p>
        </div>
      </div>
    </div>
  );
}
