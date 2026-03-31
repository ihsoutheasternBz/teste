import Link from "next/link";
import { CheckSquare, BarChart3, Zap, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-7 w-7 text-indigo-600" />
            <span className="text-xl font-bold text-gray-900">TaskFlow</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-gray-600 hover:text-gray-900">Funcionalidades</a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900">Preços</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium">
              Entrar
            </Link>
            <Link
              href="/register"
              className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Começar grátis
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Gestão de projetos
          <span className="text-indigo-600 block">simples e poderosa</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto">
          Organize tarefas, acompanhe o progresso da equipe e entregue projetos no prazo com o TaskFlow.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            Começar gratuitamente
          </Link>
          <Link
            href="/login"
            className="bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold border border-gray-200 hover:border-gray-300 transition-colors"
          >
            Ver demonstração
          </Link>
        </div>
        <p className="mt-4 text-sm text-gray-400">Sem cartão de crédito. Plano gratuito para sempre.</p>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Tudo que você precisa para entregar mais
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <CheckSquare className="h-8 w-8 text-indigo-600" />,
              title: "Kanban Board",
              desc: "Visualize o fluxo de trabalho com boards drag-and-drop intuitivos.",
            },
            {
              icon: <BarChart3 className="h-8 w-8 text-indigo-600" />,
              title: "Relatórios em tempo real",
              desc: "Dashboards com métricas de produtividade e progresso dos projetos.",
            },
            {
              icon: <Zap className="h-8 w-8 text-indigo-600" />,
              title: "Rápido e simples",
              desc: "Interface limpa pensada para você focar no que importa: entregar.",
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Planos simples e transparentes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900">Gratuito</h3>
            <p className="text-4xl font-extrabold text-gray-900 mt-4">R$ 0<span className="text-base font-normal text-gray-500">/mês</span></p>
            <ul className="mt-6 space-y-3 text-gray-600">
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> Até 3 projetos</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> 20 tarefas por projeto</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-green-500" /> Dashboard básico</li>
            </ul>
            <Link href="/register" className="mt-8 block text-center bg-gray-100 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
              Começar grátis
            </Link>
          </div>
          {/* Pro */}
          <div className="bg-indigo-600 rounded-2xl p-8 shadow-lg shadow-indigo-200 relative">
            <span className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>
            <h3 className="text-xl font-bold text-white">Pro</h3>
            <p className="text-4xl font-extrabold text-white mt-4">R$ 39<span className="text-base font-normal text-indigo-200">/mês</span></p>
            <ul className="mt-6 space-y-3 text-indigo-100">
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Projetos ilimitados</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Tarefas ilimitadas</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Relatórios avançados</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 text-yellow-400" /> Suporte prioritário</li>
            </ul>
            <Link href="/register" className="mt-8 block text-center bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
              Assinar Pro
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} TaskFlow. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
