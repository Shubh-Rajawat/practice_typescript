import type React from "react"
import Icon from "@/components/icon";
import loginBackground from "@/assets/login-background.png";
import LOGO from "@/assets/logo.png";

interface AuthLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  showTestimonial?: boolean
}

export default function FormLayout({
  children,
  title = "Welcome to E-Notary",
  subtitle = "Secure, Digital, Trusted",
  showTestimonial = true,
}: AuthLayoutProps) {
  return (
    <div style={{ minHeight: 'calc(100vh - 55px)'}} className='d-flex'>
      {/* Left Side - Branding & Information */}
      <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white position-relative overflow-hidden">
        {/* Background Pattern */}
        <div
          className="position-absolute w-100 h-100 opacity-10"
          style={{
            backgroundColor: "linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundImage: `url(${loginBackground})`,
          }}
        />

        <div className="container text-center position-relative z-1">
          {/* Logo/Brand Section */}
          <div className="mb-5">
            <h2 className="fw-bold mb-3 text-white">E-notary and stamping system</h2>
            <p className="lead mb-0 text-white">{subtitle}</p>
          </div>

        </div>

        {/* Bottom Trust Indicators */}
        <div className="position-absolute text-black bottom-0 start-0 end-0 p-4">
          <div className="d-flex justify-content-center align-items-center gap-4 opacity-75 text-white">
            <div className="text-center">
              <small>50K+ Users</small>
            </div>
            <div className="text-center">
              <i className="fas fa-file-signature mb-1 d-block"></i>
              <small>1M+ Documents</small>
            </div>
            <div className="text-center">
              <i className="fas fa-award mb-1 d-block"></i>
              <small>SOC 2 Certified</small>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Authentication Form */}
      <div className="col-lg-6 col-12 d-flex flex-column">
        {/* Header for mobile */}
        <div className="d-lg-none text-white text-center py-4"
        style={{
          background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
        }}
        >
          <div
            className="bg-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow"
            style={{ width: "60px", height: "60px" }}
          >
            <img
              src={LOGO}
              alt="E-Notary Logo"
              style={{ width: "35px", height: "35px", objectFit: "contain" }}
            />
          </div>
          <h2 className="h4 mb-1">{title}</h2>
          <p className="mb-0 opacity-75 text-white">{subtitle}</p>
        </div>

        {/* Form Container */}
        <div className="flex-grow-1 d-flex align-items-center justify-content-center p-4">
          <div className="w-100" style={{ maxWidth: "400px" }}>
            {/* Security Badge */}
            <div className="text-center mb-4">
              <div className="d-inline-flex align-items-center bg-light rounded-pill px-3 py-2 shadow-sm">
                <Icon name='lock'/>
                <small className="text-muted fw-medium">Secure Connection</small>
              </div>
            </div>

            {/* Form Content */}
            <div>{children}</div>

            {/* Footer Links */}
            <div className="text-center mt-4">
              <div className="d-flex justify-content-center gap-4 mb-3">
                <a href="#" className="text-decoration-none text-muted small">
                  <i className="fas fa-question-circle me-1"></i>
                  Help Center
                </a>
                <a href="#" className="text-decoration-none text-muted small">
                  <i className="fas fa-shield-alt me-1"></i>
                  Privacy Policy
                </a>
                <a href="#" className="text-decoration-none text-muted small">
                  <i className="fas fa-file-contract me-1"></i>
                  Terms of Service
                </a>
              </div>
              <p className="text-muted small mb-0">© 2025 E-Notary. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
