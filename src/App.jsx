import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth Pages
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import ForgotPassword from "./auth/ForgotPassword";

// Seller Layout & Route
import SellerLayout from "./seller/layout/SellerLayout";
import SellerRoute from "./seller/routes/SellerRoute";

// Lazy-loaded Seller Pages
const SellerDashboard = lazy(() => import("./seller/pages/SellerDashboard"));
const SellerProductSourcing = lazy(() => import("./seller/pages/SellerProductSourcing"));
const SellerMyProducts = lazy(() => import("./seller/pages/SellerMyProducts"));
const SellerProductForm = lazy(() => import("./seller/pages/SellerProductForm"));
const SellerOrders = lazy(() => import("./seller/pages/SellerOrders"));
const SellerReturns = lazy(() => import("./seller/pages/SellerReturns"));
const SellerEarnings = lazy(() => import("./seller/pages/SellerEarnings"));
const SellerPaymentHistory = lazy(() => import("./seller/pages/SellerPaymentHistory"));
const SellerStore = lazy(() => import("./seller/pages/SellerStore"));
const SellerNotifications = lazy(() => import("./seller/pages/SellerNotifications"));
const SellerSupport = lazy(() => import("./seller/pages/SellerSupport"));
const SellerReviews = lazy(() => import("./seller/pages/SellerReviews"));
const SellerMarketing = lazy(() => import("./seller/pages/SellerMarketing"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />

        <Route path="/login" element={<Navigate to="/auth/login" replace />} />
        <Route path="/signup" element={<Navigate to="/auth/signup" replace />} />
        <Route path="/forgot-password" element={<Navigate to="/auth/forgot-password" replace />} />
        <Route path="*" element={<Navigate to="/auth/login" replace />} />

        <Route
          path="/seller"
          element={
            <SellerRoute>
              <SellerLayout />
            </SellerRoute>
          }
        >
          <Route
            index
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerDashboard />
              </Suspense>
            }
          />

          <Route
            path="sourcing"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerProductSourcing />
              </Suspense>
            }
          />

          <Route
            path="products"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerMyProducts />
              </Suspense>
            }
          />

          <Route
            path="products/new"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerProductForm />
              </Suspense>
            }
          />

          <Route
            path="products/:id/edit"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerProductForm />
              </Suspense>
            }
          />

          <Route
            path="orders"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerOrders />
              </Suspense>
            }
          />

          <Route
            path="returns"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerReturns />
              </Suspense>
            }
          />

          <Route
            path="earnings"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerEarnings />
              </Suspense>
            }
          />

          <Route
            path="payments"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerPaymentHistory />
              </Suspense>
            }
          />

          <Route
            path="store"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerStore />
              </Suspense>
            }
          />

          <Route
            path="notifications"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerNotifications />
              </Suspense>
            }
          />

          <Route
            path="support"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerSupport />
              </Suspense>
            }
          />

          <Route
            path="reviews"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerReviews />
              </Suspense>
            }
          />

          <Route
            path="marketing"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <SellerMarketing />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;