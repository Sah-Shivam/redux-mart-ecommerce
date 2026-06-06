import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './app/store';
import AppRoutes from './routes/AppRoutes';
import Loader from './components/common/Loader';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loader fullPage={true} />} persistor={persistor}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
