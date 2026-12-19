import { useRouteError } from "react-router-dom";

/**
 * Tela de erro amigável para qualquer rota. Evita a tela padrão
 * "Unexpected Application Error!" do React Router.
 */
export default function RouteError() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="min-h-svh flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Algo deu errado
        </h1>
        <p className="text-gray-600 mb-6">
          Não foi possível exibir esta página. Recarregue e, se o problema
          continuar, desative a tradução automática do navegador.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          Recarregar
        </button>
      </div>
    </div>
  );
}
