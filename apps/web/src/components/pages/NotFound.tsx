import Link from 'next/link';
import { Button } from '@/components/ui/primitives/Button';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="text-center max-w-md">
          <div className="text-[120px] font-bold text-[var(--primary-brand)] mb-4">404</div>
          <h1 className="text-[32px] font-bold text-[var(--text-primary)] mb-4">
            Страница не найдена
          </h1>
          <p className="text-[16px] text-[var(--text-secondary)] mb-8">
            К сожалению, запрашиваемая страница не существует или была перемещена.
          </p>
          <Link href="/">
            <Button variant="primary" size="lg">
              <Home className="w-5 h-5" />
              На главную
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
