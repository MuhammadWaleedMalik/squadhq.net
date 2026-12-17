import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Privacy from './views/Privacy';
import Blog from './views/Blog';
import Contact from './views/Contact';
import Cookies from './views/Cookies';
import Terms from './views/Terms';

import FAQs from './views/Faqs';

import AskQuestion from './views/services/AskQuestion';
import Accessanduse from './views/Accessanduse';
import FileUpload from './views/services/FileUpload';
import Pricing from './views/Pricing';
import PricingBasic from './views/PricingBasic';
import PricingPro from './views/PricingPro';
import PricingEnterprise from './views/PricingEnterprice';
import DashboardC from './views/DashboardC';



function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                     <Route path ='/admin/*' element={<DashboardC />} />
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                
                <Route path="/blogs" element={<Blog />} />
             
                <Route path="/preservation" element={<Privacy />} />

                <Route path="/access-/-use" element={<Accessanduse />} />
                
                
                <Route path="/contact-us" element={<Contact />} />
             
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
    
                <Route path="/cookies" element={<Cookies />} />
    
                <Route path="/stewardship" element={<FileUpload />} />
                <Route path="/use" element={<AskQuestion />} />
    
     <Route path="pricing" element={<Pricing />} />
            <Route path="pricing/basic" element={<PricingBasic/>} />
            <Route path="pricing/pro" element={<PricingPro />} />
            <Route path="pricing/enterprise" element={<PricingEnterprise />} />



                {/* <Route
                  path="/become-buyer"
                  element={
                  <ProtectedRoute>
                    <BecomeBuyer />
                  </ProtectedRoute>
                  }
                />
                <Route
                  path="/become-seller"
                  element={
                  <ProtectedRoute>
                    <BecomeSeller />
                  </ProtectedRoute>
                  }
                />
                <Route
                  path="/ask-question"
                  element={
                  <ProtectedRoute>
                    <AskQuestion />
                  </ProtectedRoute>
                  }
                /> */}
                

                </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;