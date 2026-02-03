import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/atoms/Button';

export default function CheckoutSuccessPage(): React.JSX.Element {
    return (
        <div className="py-16 lg:py-24">
            <div className="max-w-2xl mx-auto px-4 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} className="text-green-600" />
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
                    Thank You for Your Order
                </h1>

                <p className="text-lg text-neutral-600 mb-2">
                    Your order has been confirmed and will be shipped shortly.
                </p>

                <p className="text-neutral-500 mb-8">
                    A confirmation email has been sent to your email address.
                </p>

                <div className="bg-neutral-50 rounded-lg p-6 mb-8">
                    <p className="text-sm text-neutral-600 mb-2">Order Number</p>
                    <p className="text-xl font-mono font-medium text-neutral-900">
                        #BSP-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                    </p>
                </div>

                <Link href="/shop">
                    <Button size="lg">
                        Continue Shopping
                        <ArrowRight size={20} className="ml-2" />
                    </Button>
                </Link>
            </div>
        </div>
    );
}
