import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import RoomList from "./components/RoomList";
import RoomDetails from "./components/RoomDetails";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";
import Login from "./components/Login";
import Register from "./components/Register";
import AddRoom from "./components/AddRoom";
import ViewRoom from "./components/View";
import EditRoom from "./components/EditRoom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/config";
import { setUser, clearUser } from "./redux/actions/authActions";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
            displayName:
              user.displayName || user.email.split("@")[0],
          })
        );
      } else {
        dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <div className="App">
      <Navbar />
      <div className="container mt-4">
        <Routes>
          {/* Home page with room list */}
          <Route
            path="/"
            element={
              isAuthenticated ? <RoomList /> : <Navigate to="/login" />
            }
          />

          {/* Room details (view) */}
          <Route
            path="/rooms/:roomId"
            element={
              <PrivateRoute>
                <RoomDetails />
              </PrivateRoute>
            }
          />

          {/* Reservation */}
          <Route
            path="/reserve/:roomId"
            element={
              <PrivateRoute>
                <ReservationForm />
              </PrivateRoute>
            }
          />

          {/* Reservation list */}
          <Route
            path="/reservations"
            element={
              <PrivateRoute>
                <ReservationList />
              </PrivateRoute>
            }
          />

          {/* Add new room */}
          <Route
            path="/add-room"
            element={
              <PrivateRoute>
                <AddRoom />
              </PrivateRoute>
            }
          />

          {/* View single room (custom view page) */}
          <Route
            path="/view/:id"
            element={
              <PrivateRoute>
                <ViewRoom />
              </PrivateRoute>
            }
          />

          {/* Edit room */}
          <Route
            path="/edit/:id"
            element={
              <PrivateRoute>
                <EditRoom />
              </PrivateRoute>
            }
          />

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
