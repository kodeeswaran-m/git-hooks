
import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_USERS_REQUEST,
} from "./users.types";
import { fetchUsersApi,type  UsersApiResponse } from "./api/usersApi";
import {
  fetchUsersSuccess,
  fetchUsersFailure,
} from "./users.actions";

// Worker Saga
function* fetchUsersSaga() {
  try {
    const response: UsersApiResponse = yield call(fetchUsersApi);

    yield put(fetchUsersSuccess(response.users));
  } catch (error) {
    yield put(fetchUsersFailure((error as Error).message));
  }
}

// Watcher Saga
export function* usersRootSaga() {
  yield takeLatest(FETCH_USERS_REQUEST, fetchUsersSaga);
}

