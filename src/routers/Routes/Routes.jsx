import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout/MainLayout";
import Home from "../../pages/HomePage/Home/Home";
import Cart from "../../pages/CartPage/Cart/Cart";
import Community from "../../pages/CommunityPage/Community/Community";
import Construction from "../../ConstructionPage/Construction/Construction";
import Forgot from "../../pages/AuthPages/Forgot/Forgot";
import Contact from "../../pages/ContactPage/Contact";
import EmailSignUp from "../../pages/AuthPages/EmailSignUp/EmailSignUp";
import PhoneSignUp from "../../pages/AuthPages/PhoneSignUp/PhoneSignUp";
import EmailSignIn from "../../pages/AuthPages/EmailSignIn/EmailSignIn";
import Checkout from "../../pages/CheckoutPage/Checkout";
import Address from "../../pages/BillingAddress/Address";
import ProductDetails from "../../pages/ProductDetailsPage/ProductDetails/ProductDetails";
import CustomerDashboard from "../../layouts/CustomerDashboard/CustomerDashboard";
import CustomerProfileHome from "../../pages/DashboardPages/CustomerPages/CustomerProfileHome/CustomerProfileHome";
import UpdateCustomerAccountDetails from "../../pages/DashboardPages/CustomerPages/UpdateCustomerAccountDetails/UpdateCustomerAccountDetails";
import CustomerAccountDetails from "../../pages/DashboardPages/CustomerPages/CustomerAccountDetails/CustomerAccountDetails";
import SavedProductsList from "../../pages/DashboardPages/CustomerPages/SavedProductsList/SavedProductsList";
import YourPoints from "../../pages/DashboardPages/CustomerPages/YourPoints/YourPoints";
import MyRefer from "../../pages/DashboardPages/CustomerPages/MyRefer/MyRefer";
import OrderHistory from "../../pages/DashboardPages/CustomerPages/OrderHistory/OrderHistory";
import OrderDetails from "../../pages/DashboardPages/CustomerPages/OrderDetails/OrderDetails";

import AdminDashboard from "../../layouts/AdminDashboard/AdminDashboard";
import AdminHome from "../../pages/DashboardPages/AdminPages/AdminHome/AdminHome";
import Categories from "../../pages/DashboardPages/AdminPages/Categories/Categories";
import Products from "../../pages/DashboardPages/AdminPages/Products/Products";
import AddProduct from "../../pages/DashboardPages/AdminPages/AddProduct/AddProduct";
import UpdateProduct from "../../pages/DashboardPages/AdminPages/UpdateProduct/UpdateProduct";
import Top_Banners from "../../pages/DashboardPages/AdminPages/Banners/Banners";
import Second_Banners from "../../pages/DashboardPages/AdminPages/Banners2/Banners";
import PromoCodes from "../../pages/DashboardPages/AdminPages/PromoCodes/PromoCodes";
import Orders from "../../pages/DashboardPages/AdminPages/Orders/Orders";
import ViewOrder from "../../pages/DashboardPages/AdminPages/ViewOrder/ViewOrder";
import ViewUser from "../../pages/DashboardPages/AdminPages/ViewUser/ViewUser";
import ContactInfo from "../../pages/DashboardPages/AdminPages/ContactInfo/ContactInfo";
import Features from "../../pages/DashboardPages/AdminPages/Features/Features";
import DeliveryCharge from "../../pages/DashboardPages/AdminPages/DeliveryCharge/DeliveryCharge";
import DiscountOffer from "../../pages/DashboardPages/AdminPages/DiscountOffer/DiscountOffer";
import EmployeeList from "../../pages/DashboardPages/AdminPages/EmployeeList/EmployeeList";
import ViewEmployee from "../../pages/DashboardPages/AdminPages/ViewEmployee/ViewEmployee";
import CustomerList from "../../pages/DashboardPages/AdminPages/CustomerList/CustomerList";
import AdminList from "../../pages/DashboardPages/AdminPages/AdminList/AdminList";
import VideoPlayer from "../../pages/DashboardPages/AdminPages/VideoPlayer/VideoPlayer";
import Privacy from "../../pages/DashboardPages/AdminPages/Privacy/Privacy";
import Refund from "../../pages/DashboardPages/AdminPages/Refund/Refund";
import Terms from "../../pages/DashboardPages/AdminPages/Terms/Terms";
import Property from "../../pages/DashboardPages/AdminPages/Property/Property";
import About from "../../pages/DashboardPages/AdminPages/About/About";
import SocialMedia from "../../pages/DashboardPages/AdminPages/SocialMedia/SocialMedia";
import SettingsPage from "../../pages/DashboardPages/AdminPages/SettingsPage/SettingsPage";
import Payment from "../../pages/DashboardPages/AdminPages/Payment/Payment";
import Shipping from "../../pages/DashboardPages/AdminPages/Shipping/Shipping";
import AnalyticsPage from "../../_components/Analytics/AnalyticsPage";
import Notifications from "../../_components/Notifications";
import Upload from "../../_components/upload_tool/Upload";
import EmployeeHome from "../../pages/DashboardPages/EmployeePages/EmployeeHome/EmployeeHome";


import ProductsByCategory  from "../../pages/ProductsByCategory/ProductsByCategory";
import PrivacyPolicy from "../../pages/PolicyPages/PrivacyPolicy/PrivacyPolicy";
import RefundPolicy from "../../pages/PolicyPages/RefundPolicy/RefundPolicy";
import TermsOfService from "../../pages/PolicyPages/TermsOfService/TermsOfService";
import IntellectualProperty from "../../pages/PolicyPages/IntellectualProperty/IntellectualProperty";
import AboutUs from "../../pages/PolicyPages/AboutUs/AboutUs";
import PaymentPolicy from "../../pages/PolicyPages/PaymentPolicy/PaymentPolicy";
import ShippingPolicy from "../../pages/PolicyPages/ShippingPolicy/ShippingPolicy";
import OTPVerification from "../../pages/OTPVerification/OTPVerification";
import PaymentMethod from "../../pages/PaymentMethod/PaymentMethod";
import PaymentFailed from "../../pages/PaymentMethod/PaymentFailed";
import PaymentSuccess from "../../pages/PaymentMethod/PaymentSuccess";
import NoAccessPage from "../../_components/NoAccessPage";
import ErrorPage from "../../components/ErrorPage/ErrorPage";



const router = createBrowserRouter([
  // Main public routes
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/product-details/:url", element: <ProductDetails /> },
      { path: "/category/:categoryUrl", element: <ProductsByCategory /> },
      { path: "/sign-up-with-email-address", element: <EmailSignUp /> },
      { path: "/sign-up-with-phone-number", element: <PhoneSignUp /> },
      { path: "/sign-in-with-email-address", element: <EmailSignIn /> },
      { path: "/forgot-password", element: <Forgot /> },
      { path: "/contact-with-us", element: <Contact /> },
      { path: "/shopping-cart", element: <Cart /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/billing-address", element: <Address /> },
      { path: "/verify-number", element: <OTPVerification /> },
      { path: "/payment-method", element: <PaymentMethod /> },
      { path: "/payment-failed", element: <PaymentFailed /> },
      { path: "/payment-success", element: <PaymentSuccess /> },
      { path: "/about-us", element: <AboutUs /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/refund-policy", element: <RefundPolicy /> },
      { path: "/shipping-policy", element: <ShippingPolicy /> },
      { path: "/payment-policy", element: <PaymentPolicy /> },
      { path: "/terms-of-service", element: <TermsOfService /> },
      { path: "/intellectual-property", element: <IntellectualProperty /> },
      { path: "/community", element: <Community /> },
      { path: "/profile", element: <Construction /> },
      { path: "/no-access", element: <NoAccessPage /> },
    ],
  },
{
  path: "/profile",
  element: <CustomerDashboard />,
  errorElement: <ErrorPage />,
  children: [
    { path: "", element: <CustomerProfileHome /> },
    { path: "account-details", element: <CustomerAccountDetails /> },
    { path: "update-account", element: <UpdateCustomerAccountDetails /> },
    { path: "saved-products", element: <SavedProductsList /> },
    { path: "your-points", element: <YourPoints /> },
    { path: "my-refer", element: <MyRefer /> },
    { path: "order-history", element: <OrderHistory /> },
    { path: "order-details/:orderId", element: <OrderDetails /> },
  ],
},

 {
  path: "/dashboard",
  element: <AdminDashboard />, // Layout for all admin pages
  children: [
    { path: "", element: <AdminHome /> }, // Default page for /dashboard/admin
    { path: "home", element: <AdminHome /> },
    { path: "categories", element: <Categories /> },
    { path: "products", element: <Products /> },
    { path: "add-new-product", element: <AddProduct /> },
    { path: "update-product/:id", element: <UpdateProduct /> },
    { path: "top-banners", element: <Top_Banners /> },
    { path: "second-banners", element: <Second_Banners /> },
    { path: "promo-codes", element: <PromoCodes /> },
    { path: "all-order", element: <Orders /> },
    { path: "view-order/:id", element: <ViewOrder /> },
    { path: "admin-list", element: <AdminList /> },
    { path: "view-user/:id", element: <ViewUser /> },
    { path: "employee-list", element: <EmployeeList /> },
    { path: "customer-list", element: <CustomerList /> },
    { path: "view-employee/:id", element: <ViewEmployee /> },
    { path: "contact-info", element: <ContactInfo /> },
    { path: "features", element: <Features /> },
    { path: "delivery-charge", element: <DeliveryCharge /> },
    { path: "discount-offer", element: <DiscountOffer /> },
    { path: "video-player", element: <VideoPlayer /> },
    { path: "privacy-policy", element: <Privacy /> },
    { path: "about-us", element: <About /> },
    { path: "social-media", element: <SocialMedia /> },
    { path: "refund-policy", element: <Refund /> },
    { path: "shipping-policy", element: <Shipping /> },
    { path: "payment-policy", element: <Payment /> },
    { path: "terms-of-service", element: <Terms /> },
    { path: "intellectual-property", element: <Property /> },
    { path: "settings", element: <SettingsPage /> },
    { path: "analytics", element: <AnalyticsPage /> },
    { path: "file-upload", element: <Upload /> },
    { path: "notifications", element: <Notifications /> },
  ],
}
]);

export default router;
