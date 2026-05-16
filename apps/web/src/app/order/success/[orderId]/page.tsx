import type { Metadata } from "next";

import OrderSuccessPage from "@/components/pages/OrderSuccessPage";

interface OrderSuccessRouteProps {
  params: {
    orderId: string;
  };
}

export function generateMetadata({ params }: OrderSuccessRouteProps): Metadata {
  return {
    title: `Заказ ${params.orderId} оформлен`,
    description:
      "Страница успешного оформления заказа Klimat72 с номером заказа и дальнейшими шагами."
  };
}

export default function Page({ params }: OrderSuccessRouteProps) {
  return <OrderSuccessPage orderId={params.orderId} />;
}
