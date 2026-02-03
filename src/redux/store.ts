import { createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import { usersReducer } from "./users.reducer";
import { usersRootSaga } from "./users.saga";

const sagaMiddleware = createSagaMiddleware();

export const store = createStore(
  usersReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(usersRootSaga);

export type RootState = ReturnType<typeof usersReducer>;


