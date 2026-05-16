'use client';

import { useState } from 'react';
import { X, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/primitives/Button';
import { Input } from '@/components/ui/primitives/Input';
import { PhoneInput } from '@/components/ui/primitives/PhoneInput';
import { ImageWithFallback } from '@/components/ui/primitives/ImageWithFallback';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuizAnswers {
  area?: string;
  roomType?: string;
  budget?: string;
  noise?: string;
  heating?: string;
}

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<QuizAnswers>({});

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const handleAnswer = (key: keyof QuizAnswers, value: string) => {
    setAnswers({ ...answers, [key]: value });
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(6); // Results screen
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const reset = () => {
    setCurrentStep(1);
    setAnswers({});
  };

  if (!isOpen) return null;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
              Какая площадь помещения?
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { value: '20', label: '📐 до 20 м²', sublabel: 'Кухня, небольшая комната' },
                { value: '20-35', label: '📐 20–35 м²', sublabel: 'Стандартная комната' },
                { value: '35-55', label: '📐 35–55 м²', sublabel: 'Большая комната или студия' },
                { value: '55-80', label: '📐 55–80 м²', sublabel: 'Просторная гостиная' },
                { value: '80+', label: '📐 80+ м²', sublabel: 'Дом или большой зал' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer('area', option.value)}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    answers.area === option.value
                      ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                      : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="text-[20px] font-semibold text-[var(--text-primary)] mb-1">
                    {option.label}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    {option.sublabel}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
              Тип помещения?
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: 'apartment', label: '🏠 Квартира' },
                { value: 'house', label: '🏡 Частный дом' },
                { value: 'office', label: '🏢 Офис' },
                { value: 'other', label: '🏗️ Другое' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer('roomType', option.value)}
                  className={`p-8 rounded-xl border-2 transition-all text-center ${
                    answers.roomType === option.value
                      ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                      : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="text-[24px] font-semibold text-[var(--text-primary)]">
                    {option.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
              Ваш бюджет на всё включено (с монтажом)?
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '45000', label: '💰 до 45 000 ₽', sublabel: 'Базовые модели' },
                { value: '45-70', label: '💰 45–70 000 ₽', sublabel: 'Оптимальное качество' },
                { value: '70-100', label: '💰 70–100 000 ₽', sublabel: 'Премиум-сегмент' },
                { value: '100+', label: '💰 100 000 ₽+', sublabel: 'Лучшие бренды' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer('budget', option.value)}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    answers.budget === option.value
                      ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                      : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="text-[20px] font-semibold text-[var(--text-primary)] mb-1">
                    {option.label}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    {option.sublabel}
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => handleAnswer('budget', 'undecided')}
              className={`w-full p-6 rounded-xl border-2 transition-all text-center ${
                answers.budget === 'undecided'
                  ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                  : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
              }`}
            >
              <div className="text-[18px] font-semibold text-[var(--text-primary)]">
                🤷 Не определился с бюджетом
              </div>
            </button>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
              Важна ли тишина?
            </h2>

            <div className="space-y-4">
              {[
                { value: 'very', label: '🔇 Да, очень важна', sublabel: 'Спальня, детская. Будет работать ночью.' },
                { value: 'moderate', label: '🔉 Не критично', sublabel: 'Гостиная или кухня.' },
                { value: 'not-important', label: '🔊 Не важно', sublabel: 'Производственное или офисное помещение.' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer('noise', option.value)}
                  className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                    answers.noise === option.value
                      ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                      : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="text-[20px] font-semibold text-[var(--text-primary)] mb-1">
                    {option.label}
                  </div>
                  <div className="text-[14px] text-[var(--text-secondary)]">
                    {option.sublabel}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)] mb-6">
              Нужен обогрев зимой?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { value: '-25', label: '🌡️ Да, до -25°C', sublabel: 'Работать всю зиму' },
                { value: '-15', label: '🌡️ Да, до -15°C', sublabel: 'До сильных морозов' },
                { value: 'summer', label: '☀️ Нет, только лето', sublabel: 'Только охлаждение' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer('heating', option.value)}
                  className={`p-6 rounded-xl border-2 transition-all text-center ${
                    answers.heating === option.value
                      ? 'border-[var(--primary-brand)] bg-[var(--primary-light)]'
                      : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                  }`}
                >
                  <div className="text-[20px] font-semibold text-[var(--text-primary)] mb-2">
                    {option.label}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    {option.sublabel}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h2 className="text-[24px] font-bold text-[var(--text-primary)]">
              Вот что вам подходит
            </h2>
            <p className="text-[16px] text-[var(--text-secondary)]">
              3 лучших варианта для вашей квартиры {answers.area ? `${answers.area} м²` : ''}
            </p>

            {/* Result Cards */}
            <div className="space-y-4">
              {[1, 2, 3].map((index) => (
                <div key={index} className="bg-white rounded-xl p-4 border border-[var(--border-color)] shadow-[var(--shadow-card)]">
                  <div className="flex gap-4">
                    {/* Image */}
                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <ImageWithFallback
                        src={`/images/${
                          index === 1
                            ? 'product-mitsubishi-msz-ln25vg'
                            : index === 2
                              ? 'product-daikin-ftxb35c'
                              : 'product-hisense-as09uw'
                        }.jpg`}
                        alt="Кондиционер"
                        className="w-full h-full object-cover"
                        width={96}
                        height={96}
                        sizes="96px"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--success-light)] text-[var(--success)] rounded-full text-[12px] font-medium mb-2">
                        <span>Почему вам подходит:</span>
                        <span>🔇 Тихий</span>
                        <span>✓ Ваш бюджет</span>
                        {answers.heating !== 'summer' && <span>🌡️ Работает до {answers.heating}°C</span>}
                      </div>

                      <h3 className="text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                        Mitsubishi Electric MSZ-LN{index === 1 ? '25' : index === 2 ? '35' : '50'}VG
                      </h3>

                      <p className="text-[18px] font-bold text-[var(--text-primary)] mb-3">
                        с монтажом {(55000 + index * 10000).toLocaleString('ru-RU')} ₽
                      </p>

                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          Подробнее
                        </Button>
                        <Button variant="primary" size="sm">
                          В корзину
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Manual Selection */}
            <div className="border-t border-[var(--border-color)] pt-6">
              <p className="text-[16px] text-[var(--text-primary)] mb-4 text-center">
                Не нашли подходящий? Подберём вручную за 5 минут
              </p>

              <div className="grid md:grid-cols-2 gap-3">
                <Input placeholder="Ваше имя" />
                <PhoneInput label="" />
              </div>

              <Button variant="primary" size="lg" className="w-full mt-3">
                Перезвоните мне
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-[620px] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[var(--border-color)] px-6 py-4 flex items-center justify-between">
          <h1 className="text-[20px] font-bold text-[var(--text-primary)]">
            Подбор кондиционера
          </h1>
          {currentStep <= totalSteps && (
            <div className="text-[14px] text-[var(--text-secondary)]">
              Шаг {currentStep} из {totalSteps}
            </div>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[var(--bg-base)] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {currentStep <= totalSteps && (
          <div className="h-1 bg-[var(--bg-base)]">
            <div
              className="h-full bg-[var(--primary-brand)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {renderStep()}
        </div>

        {/* Footer */}
        {currentStep > 1 && currentStep <= totalSteps && (
          <div className="border-t border-[var(--border-color)] px-6 py-4">
            <Button variant="ghost" size="md" onClick={goBack}>
              <ChevronLeft className="w-4 h-4 mr-1" />
              Назад
            </Button>
          </div>
        )}

        {currentStep === 6 && (
          <div className="border-t border-[var(--border-color)] px-6 py-4 flex gap-3">
            <Button variant="ghost" size="md" onClick={reset} className="flex-1">
              Пройти заново
            </Button>
            <Button variant="secondary" size="md" onClick={onClose} className="flex-1">
              Закрыть
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
