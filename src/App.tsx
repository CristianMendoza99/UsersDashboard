import { QueryClient, QueryClientProvider } from "react-query";
import { UserCardList } from "@components";

/**
 * Cliente para el uso de react-query
 */
const queryClient = new QueryClient();

/**
 * Componente principal de la aplicación
 * @constructor
 */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-4">
        <UserCardList />
      </div>
    </QueryClientProvider>
  );
};

export default App;
