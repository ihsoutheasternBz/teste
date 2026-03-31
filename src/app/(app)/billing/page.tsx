import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PLANS } from "@/lib/stripe";
import BillingClient from "@/components/billing-client";

export default async function BillingPage() {
  const session = await auth();
  const userId = session!.user.id;

  const subscription = await prisma.subscription.findUnique({
    where: { userId },
  });

  const isPro = subscription?.plan === "PRO" && subscription?.status === "ACTIVE";

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Planos e Cobrança</h1>
        <p className="text-gray-500 mt-1">Gerencie sua assinatura</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Plano atual</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {isPro ? "Pro" : "Gratuito"}
            </p>
            {isPro && subscription?.stripeCurrentPeriodEnd && (
              <p className="text-sm text-gray-400 mt-1">
                Renova em {new Date(subscription.stripeCurrentPeriodEnd).toLocaleDateString("pt-BR")}
              </p>
            )}
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${isPro ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600"}`}>
            {isPro ? "Ativo" : "Gratuito"}
          </span>
        </div>
      </div>

      <BillingClient isPro={isPro} plans={PLANS} />
    </div>
  );
}
