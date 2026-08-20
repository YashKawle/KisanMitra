import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage from '../pages/Home';
import AboutPage from '../pages/About';
import ContactPage from '../pages/Contact';
import MarketplacePage from '../pages/Marketplace';
import EquipmentRentalPage from '../pages/EquipmentRental';
import LoginPage from '../pages/Login';
import RegisterPage from '../pages/Register';

import FarmerDashboardLayout from '../layouts/FarmerDashboardLayout';
import MillerDashboardLayout from '../layouts/MillerDashboardLayout';
import TraderDashboardLayout from '../layouts/TraderDashboardLayout';
import UserDashboardLayout from '../layouts/UserDashboardLayout';
import AdminDashboardLayout from '../layouts/AdminDashboardLayout';

import FarmerDashboardPage from '../pages/FarmerDashboard';
import MillerDashboardPage from '../pages/MillerDashboard';
import TraderDashboardPage from '../pages/TraderDashboard';
import UserDashboardPage from '../pages/UserDashboard';
import AdminDashboardPage from '../pages/AdminDashboard';

import FarmerProfile from '../pages/dashboard/FarmerProfile';
import FarmerCrops from '../pages/dashboard/FarmerCrops';
import FarmerWeather from '../pages/dashboard/FarmerWeather';
import FarmerOrders from '../pages/dashboard/FarmerOrders';
import FarmerSupport from '../pages/dashboard/FarmerSupport';

import MillerProfile from '../pages/dashboard/MillerProfile';
import MillerInventory from '../pages/dashboard/MillerInventory';
import MillerOrders from '../pages/dashboard/MillerOrders';
import MillerSupport from '../pages/dashboard/MillerSupport';

import TraderProfile from '../pages/dashboard/TraderProfile';
import TraderPurchases from '../pages/dashboard/TraderPurchases';
import TraderInventory from '../pages/dashboard/TraderInventory';
import TraderSupport from '../pages/dashboard/TraderSupport';

import UserProfile from '../pages/dashboard/UserProfile';
import UserListings from '../pages/dashboard/UserListings';
import UserTransactions from '../pages/dashboard/UserTransactions';
import UserSupport from '../pages/dashboard/UserSupport';

import AdminUsers from '../pages/admin/AdminUsers';
import AdminListings from '../pages/admin/AdminListings';
import AdminEquipment from '../pages/admin/AdminEquipment';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminSiteContent from '../pages/admin/AdminSiteContent';

import TermsPage from '../pages/Terms';
import PrivacyPolicyPage from '../pages/PrivacyPolicy';
import NotFoundPage from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/marketplace" element={<MarketplacePage />} />
      <Route path="/equipment" element={<EquipmentRentalPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/dashboard/farmer" element={<ProtectedRoute roles={['farmer']}><FarmerDashboardLayout /></ProtectedRoute>}>
        <Route index element={<FarmerDashboardPage />} />
        <Route path="profile" element={<FarmerProfile />} />
        <Route path="crops" element={<FarmerCrops />} />
        <Route path="weather" element={<FarmerWeather />} />
        <Route path="orders" element={<FarmerOrders />} />
        <Route path="support" element={<FarmerSupport />} />
      </Route>

      <Route path="/dashboard/miller" element={<ProtectedRoute roles={['miller']}><MillerDashboardLayout /></ProtectedRoute>}>
        <Route index element={<MillerDashboardPage />} />
        <Route path="profile" element={<MillerProfile />} />
        <Route path="inventory" element={<MillerInventory />} />
        <Route path="orders" element={<MillerOrders />} />
        <Route path="support" element={<MillerSupport />} />
      </Route>

      <Route path="/dashboard/trader" element={<ProtectedRoute roles={['trader']}><TraderDashboardLayout /></ProtectedRoute>}>
        <Route index element={<TraderDashboardPage />} />
        <Route path="profile" element={<TraderProfile />} />
        <Route path="purchases" element={<TraderPurchases />} />
        <Route path="inventory" element={<TraderInventory />} />
        <Route path="support" element={<TraderSupport />} />
      </Route>

      <Route path="/dashboard/user" element={<ProtectedRoute roles={['user']}><UserDashboardLayout /></ProtectedRoute>}>
        <Route index element={<UserDashboardPage />} />
        <Route path="profile" element={<UserProfile />} />
        <Route path="listings" element={<UserListings />} />
        <Route path="transactions" element={<UserTransactions />} />
        <Route path="support" element={<UserSupport />} />
      </Route>

      <Route path="/dashboard/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboardLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="listings" element={<AdminListings />} />
        <Route path="equipment" element={<AdminEquipment />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="content" element={<AdminSiteContent />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
