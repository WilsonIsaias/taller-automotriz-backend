import React, { useState, useEffect } from 'react';
import GasMonsterAI from './components/GasMonsterAI';
import FloatingBubble from './FloatingBubble';


// Main App Component
export default function TallerMecanicoApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showGasMonster, setShowGasMonster] = useState(false); // ← NUEVA LÍNEA

  const handleLogin = (username, role) => {
    setIsLoggedIn(true);
    setCurrentUser({ username, role });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentView('dashboard');
    setShowGasMonster(false); // ← NUEVA LÍNEA
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  // ← CÓDIGO MODIFICADO AQUÍ
  return (
    <>
      {showGasMonster ? (
        <GasMonsterAI onClose={() => setShowGasMonster(false)} />
      ) : (
        <>
          <div className="app-container">
            <Sidebar 
              isOpen={sidebarOpen} 
              currentView={currentView} 
              setCurrentView={setCurrentView}
              currentUser={currentUser}
              onLogout={handleLogout}
            />
            <MainContent 
              currentView={currentView} 
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
            <style jsx>{`
              .app-container {
                display: flex;
                min-height: 100vh;
                background: #141414;
                color: #fff;
                font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
                overflow-x: hidden;
              }

              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }

              body {
                overflow-x: hidden;
              }
            `}</style>
          </div>
          <FloatingBubble onClick={() => setShowGasMonster(true)} />
        </>
      )}
    </>
  );
}

// Login Component
function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Por favor ingresa usuario y contraseña');
      return;
    }

    // Simulación de login - reemplazar con llamada real al backend
    if (username === 'admin' && password === 'admin') {
      setIsAnimating(true);
      setTimeout(() => {
        onLogin(username, 'Administrador');
      }, 500);
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className={`login-container ${isAnimating ? 'fade-out' : ''}`}>
      <div className="login-background">
        <div className="animated-bg-1"></div>
        <div className="animated-bg-2"></div>
        <div className="animated-bg-3"></div>
      </div>
      
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-icon">🔧</div>
          <h1>TALLER MECÁNICO</h1>
          <p>Sistema de Gestión Integral</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="login-input"
            />
          </div>

          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Iniciar Sesión
          </button>

          <div className="login-footer">
            <a href="#" className="link">¿Olvidaste tu contraseña?</a>
          </div>
        </form>

        <div className="demo-credentials">
          <p>💡 Demo: admin / admin</p>
        </div>
      </div>

      <style jsx>{`
        .login-container {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          animation: fadeIn 0.6s ease;
        }

        .login-container.fade-out {
          animation: fadeOut 0.5s ease forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }

        .login-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .animated-bg-1, .animated-bg-2, .animated-bg-3 {
          position: absolute;
          opacity: 0.1;
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          filter: brightness(0) invert(1);
        }

        .animated-bg-1 {
          width: 800px;
          height: 800px;
          top: -200px;
          left: -200px;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>');
          animation: float1 25s ease-in-out infinite;
        }

        .animated-bg-2 {
          width: 600px;
          height: 600px;
          bottom: -150px;
          right: -150px;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>');
          animation: float2 30s ease-in-out infinite;
        }

        .animated-bg-3 {
          width: 700px;
          height: 700px;
          top: 50%;
          right: -100px;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>');
          animation: float3 35s ease-in-out infinite;
          opacity: 0.05;
        }

        @keyframes float1 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(50px, 100px) rotate(90deg);
          }
          50% {
            transform: translate(0, 200px) rotate(180deg);
          }
          75% {
            transform: translate(-50px, 100px) rotate(270deg);
          }
        }

        @keyframes float2 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          33% {
            transform: translate(-100px, -50px) rotate(120deg) scale(1.1);
          }
          66% {
            transform: translate(50px, -100px) rotate(240deg) scale(0.9);
          }
        }

        @keyframes float3 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(-100px, 50px) rotate(180deg);
          }
        }

        .login-card {
          background: rgba(26, 26, 26, 0.95);
          border: 1px solid #333;
          border-radius: 16px;
          padding: 48px;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          z-index: 1;
          animation: slideUp 0.6s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-logo {
          text-align: center;
          margin-bottom: 40px;
        }

        .logo-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.4);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 8px 32px rgba(229, 9, 20, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 12px 48px rgba(229, 9, 20, 0.6);
          }
        }

        .login-logo h1 {
          font-size: 32px;
          font-weight: 900;
          background: linear-gradient(135deg, #E50914 0%, #ff4757 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 8px;
          letter-spacing: 2px;
        }

        .login-logo p {
          color: #999;
          font-size: 14px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 16px;
          font-size: 20px;
          z-index: 1;
        }

        .login-input {
          width: 100%;
          padding: 16px 16px 16px 52px;
          background: #2a2a2a;
          border: 2px solid #333;
          border-radius: 8px;
          color: #fff;
          font-size: 15px;
          transition: all 0.3s;
        }

        .login-input:focus {
          outline: none;
          border-color: #E50914;
          background: #1a1a1a;
        }

        .login-input::placeholder {
          color: #666;
        }

        .error-message {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          color: #ff4757;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          text-align: center;
          animation: shake 0.5s;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .login-button {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 16px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .login-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .login-button:active {
          transform: translateY(0);
        }

        .login-footer {
          text-align: center;
          margin-top: 16px;
        }

        .link {
          color: #999;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }

        .link:hover {
          color: #E50914;
        }

        .demo-credentials {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #333;
          text-align: center;
        }

        .demo-credentials p {
          color: #666;
          font-size: 13px;
          background: rgba(229, 9, 20, 0.1);
          padding: 8px 16px;
          border-radius: 20px;
          display: inline-block;
        }

        @media (max-width: 768px) {
          .login-card {
            padding: 32px 24px;
            margin: 20px;
          }

          .animated-bg-1, .animated-bg-2, .animated-bg-3 {
            opacity: 0.05;
          }
        }
      `}</style>
    </div>
  );
}

// Sidebar Component
function Sidebar({ isOpen, currentView, setCurrentView, currentUser, onLogout }) {
  const menuItems = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard', section: 'main' },
    { id: 'clientes', icon: '👥', label: 'Clientes', section: 'gestión' },
    { id: 'vehiculos', icon: '🚗', label: 'Vehículos', section: 'gestión' },
    { id: 'servicios', icon: '🔧', label: 'Servicios', section: 'gestión' },
    { id: 'empleados', icon: '👨‍🔧', label: 'Empleados', section: 'gestión' },
    { id: 'ordenes', icon: '📋', label: 'Órdenes de Servicio', section: 'operaciones' },
    { id: 'facturas', icon: '🧾', label: 'Facturas', section: 'operaciones' },
    { id: 'reportes', icon: '📊', label: 'Reportes', section: 'administración' },
    { id: 'configuracion', icon: '⚙️', label: 'Configuración', section: 'sistema' },
  ];

  const sections = {
    main: 'Principal',
    gestión: 'Gestión',
    operaciones: 'Operaciones',
    administración: 'Administración',
    sistema: 'Sistema'
  };

  return (
    <div className={`sidebar ${!isOpen ? 'closed' : ''}`}>
      <div className="logo">
        <div className="logo-icon-small">🔧</div>
        <h1>TALLER</h1>
      </div>

      {Object.entries(sections).map(([key, label]) => (
        <div key={key}>
          <div className="nav-section">{label}</div>
          <nav className="nav-menu">
            {menuItems.filter(item => item.section === key).map(item => (
              <a
                key={item.id}
                href="#"
                className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView(item.id);
                }}
              >
                <span className="icon">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ))}

      <div className="user-profile">
        <div className="user-avatar">👤</div>
        <div className="user-info">
          <div className="user-name">{currentUser?.username}</div>
          <span className="user-role">{currentUser?.role}</span>
        </div>
        <button className="logout-btn" onClick={onLogout} title="Cerrar Sesión">
          🚪
        </button>
      </div>

      <style jsx>{`
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          width: 260px;
          background: linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%);
          padding: 24px 0;
          z-index: 1000;
          transition: transform 0.3s ease;
          box-shadow: 4px 0 20px rgba(0, 0, 0, 0.5);
          overflow-y: auto;
        }

        .sidebar::-webkit-scrollbar {
          width: 6px;
        }

        .sidebar::-webkit-scrollbar-track {
          background: #0d0d0d;
        }

        .sidebar::-webkit-scrollbar-thumb {
          background: #E50914;
          border-radius: 3px;
        }

        .sidebar.closed {
          transform: translateX(-260px);
        }

        .logo {
          padding: 0 24px 24px;
          border-bottom: 1px solid #333;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon-small {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .logo h1 {
          font-size: 24px;
          font-weight: 900;
          background: linear-gradient(135deg, #E50914 0%, #ff4757 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 2px;
        }

        .nav-section {
          padding: 20px 24px 8px;
          font-size: 11px;
          font-weight: 700;
          color: #808080;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .nav-menu {
          margin-bottom: 8px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          padding: 12px 24px;
          color: #b3b3b3;
          text-decoration: none;
          transition: all 0.2s;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
        }

        .nav-item:hover, .nav-item.active {
          color: #fff;
          background: rgba(229, 9, 20, 0.1);
          border-left: 4px solid #E50914;
          padding-left: 20px;
        }

        .nav-item .icon {
          width: 24px;
          height: 24px;
          margin-right: 12px;
          font-size: 18px;
        }

        .user-profile {
          margin-top: auto;
          padding: 24px;
          border-top: 1px solid #333;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .user-info {
          flex: 1;
          min-width: 0;
        }

        .user-name {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-role {
          font-size: 11px;
          color: #666;
          background: rgba(229, 9, 20, 0.2);
          padding: 2px 8px;
          border-radius: 4px;
          display: inline-block;
        }

        .logout-btn {
          width: 36px;
          height: 36px;
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 8px;
          color: #E50914;
          cursor: pointer;
          font-size: 18px;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .logout-btn:hover {
          background: #E50914;
          color: #fff;
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-260px);
          }

          .sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

// Main Content Component
function MainContent({ currentView, sidebarOpen, setSidebarOpen }) {
  return (
    <div className={`main-content ${!sidebarOpen ? 'expanded' : ''}`}>
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <span></span>
      </button>

      <div className="content-wrapper">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'clientes' && <Clientes />}
        {currentView === 'vehiculos' && <Vehiculos />}
        {currentView === 'servicios' && <Servicios />}
        {currentView === 'empleados' && <Empleados />}
        {currentView === 'ordenes' && <OrdenesServicio />}
        {currentView === 'facturas' && <Facturas />}
        {currentView === 'reportes' && <Reportes />}
        {currentView === 'configuracion' && <Configuracion />}
      </div>

      <style jsx>{`
        .main-content {
          margin-left: 260px;
          transition: margin-left 0.3s ease;
          min-height: 100vh;
          width: calc(100% - 260px);
          background: #141414;
        }

        .main-content.expanded {
          margin-left: 0;
          width: 100%;
        }

        .sidebar-toggle {
          position: fixed;
          left: 12px;
          top: 12px;
          width: 40px;
          height: 40px;
          background: rgba(20, 20, 20, 0.9);
          border: 1px solid #333;
          border-radius: 8px;
          cursor: pointer;
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }

        .sidebar-toggle:hover {
          background: #E50914;
          border-color: #E50914;
        }

        .sidebar-toggle span {
          display: block;
          width: 20px;
          height: 2px;
          background: #fff;
          position: relative;
        }

        .sidebar-toggle span::before,
        .sidebar-toggle span::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 2px;
          background: #fff;
          left: 0;
        }

        .sidebar-toggle span::before {
          top: -6px;
        }

        .sidebar-toggle span::after {
          top: 6px;
        }

        .content-wrapper {
          padding: 20px;
          padding-top: 70px;
        }

        @media (max-width: 768px) {
          .main-content {
            margin-left: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

// Dashboard Component
function Dashboard() {
  const stats = [
    { icon: '👥', label: 'Clientes Activos', value: '248', color: '#2196F3' },
    { icon: '🚗', label: 'Vehículos Registrados', value: '356', color: '#4CAF50' },
    { icon: '📋', label: 'Órdenes Activas', value: '42', color: '#FF9800' },
    { icon: '💰', label: 'Facturación Mes', value: '$45,280', color: '#E50914' },
  ];

  const recentOrders = [
    { id: 'ORD-2401', cliente: 'Juan Pérez', vehiculo: 'Toyota Corolla 2020', servicio: 'Cambio de aceite', estado: 'En proceso' },
    { id: 'ORD-2402', cliente: 'María García', vehiculo: 'Honda Civic 2019', servicio: 'Frenos completos', estado: 'Completado' },
    { id: 'ORD-2403', cliente: 'Carlos López', vehiculo: 'Ford F-150 2021', servicio: 'Transmisión', estado: 'Pendiente' },
    { id: 'ORD-2404', cliente: 'Ana Martínez', vehiculo: 'Chevrolet Spark 2018', servicio: 'Revisión general', estado: 'En proceso' },
  ];

  return (
    <div className="dashboard">
      <div className="page-header">
        <div className="animated-background">
          <div className="bg-element bg-1"></div>
          <div className="bg-element bg-2"></div>
          <div className="bg-element bg-3"></div>
        </div>
        <h1>Dashboard</h1>
        <p>Bienvenido al sistema de gestión de taller mecánico</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ '--accent-color': stat.color }}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section">
        <h2 className="section-title">Órdenes Recientes</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Orden</th>
                <th>Cliente</th>
                <th>Vehículo</th>
                <th>Servicio</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td><strong>{order.id}</strong></td>
                  <td>{order.cliente}</td>
                  <td>{order.vehiculo}</td>
                  <td>{order.servicio}</td>
                  <td>
                    <span className={`badge badge-${order.estado.toLowerCase().replace(' ', '-')}`}>
                      {order.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page-header {
          position: relative;
          background: linear-gradient(135deg, rgba(229, 9, 20, 0.1) 0%, rgba(20, 20, 20, 0.9) 100%);
          padding: 60px 40px;
          border-radius: 16px;
          margin-bottom: 32px;
          overflow: hidden;
        }

        .animated-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          opacity: 0.15;
        }

        .bg-element {
          position: absolute;
          background-size: contain;
          background-repeat: no-repeat;
          filter: brightness(0) invert(1);
        }

        .bg-1 {
          width: 300px;
          height: 300px;
          top: -50px;
          right: -50px;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>');
          animation: rotate 20s linear infinite;
        }

        .bg-2 {
          width: 200px;
          height: 200px;
          bottom: -30px;
          left: 10%;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>');
          animation: float 15s ease-in-out infinite;
        }

        .bg-3 {
          width: 250px;
          height: 250px;
          top: 50%;
          left: -50px;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>');
          animation: float 18s ease-in-out infinite reverse;
        }

        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-30px) translateX(30px);
          }
        }

        .page-header h1 {
          font-size: 48px;
          font-weight: 900;
          margin-bottom: 8px;
          position: relative;
          z-index: 1;
        }

        .page-header p {
          font-size: 18px;
          color: #999;
          position: relative;
          z-index: 1;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--accent-color);
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.2);
          border-color: var(--accent-color);
        }

        .stat-icon {
          width: 64px;
          height: 64px;
          background: rgba(229, 9, 20, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
        }

        .stat-content {
          flex: 1;
        }

        .stat-value {
          font-size: 32px;
          font-weight: 900;
          color: var(--accent-color);
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 14px;
          color: #999;
        }

        .section {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 24px;
          color: #fff;
        }

        .table-container {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: rgba(229, 9, 20, 0.1);
        }

        .data-table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .data-table td {
          padding: 16px;
          border-top: 1px solid #2a2a2a;
          font-size: 14px;
        }

        .data-table tbody tr {
          transition: all 0.2s;
        }

        .data-table tbody tr:hover {
          background: rgba(229, 9, 20, 0.05);
        }

        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .badge-en-proceso {
          background: rgba(255, 152, 0, 0.2);
          color: #FF9800;
        }

        .badge-completado {
          background: rgba(76, 175, 80, 0.2);
          color: #4CAF50;
        }

        .badge-pendiente {
          background: rgba(244, 67, 54, 0.2);
          color: #F44336;
        }

        @media (max-width: 768px) {
          .page-header {
            padding: 40px 24px;
          }

          .page-header h1 {
            font-size: 32px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .section {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

// Clientes Component
function Clientes() {
  const [clientes, setClientes] = useState([
    { id: 1, nombre: 'Juan Pérez', direccion: 'Calle 123, Ciudad', telefono: '555-0101', correo: 'juan@email.com' },
    { id: 2, nombre: 'María García', direccion: 'Av. Principal 456', telefono: '555-0102', correo: 'maria@email.com' },
    { id: 3, nombre: 'Carlos López', direccion: 'Colonia Centro 789', telefono: '555-0103', correo: 'carlos@email.com' },
  ]);

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>👥 Clientes</h1>
        <button className="btn-primary">
          <span>+</span> Nuevo Cliente
        </button>
      </div>

      <div className="content-box">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Correo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td><strong>#{cliente.id}</strong></td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.direccion}</td>
                  <td>{cliente.telefono}</td>
                  <td>{cliente.correo}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Editar">✏️</button>
                      <button className="btn-icon" title="Eliminar">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .btn-primary span {
          font-size: 20px;
        }

        .content-box {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .table-container {
          overflow-x: auto;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: rgba(229, 9, 20, 0.1);
        }

        .data-table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .data-table td {
          padding: 16px;
          border-top: 1px solid #2a2a2a;
          font-size: 14px;
        }

        .data-table tbody tr {
          transition: all 0.2s;
        }

        .data-table tbody tr:hover {
          background: rgba(229, 9, 20, 0.05);
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .btn-icon {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 6px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #E50914;
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .page-header-small {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .content-box {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}

// Vehiculos Component  
function Vehiculos() {
  const vehiculos = [
    { id: 1, cliente: 'Juan Pérez', marca: 'Toyota', modelo: 'Corolla', año: 2020, placas: 'ABC-123' },
    { id: 2, cliente: 'María García', marca: 'Honda', modelo: 'Civic', año: 2019, placas: 'DEF-456' },
    { id: 3, cliente: 'Carlos López', marca: 'Ford', modelo: 'F-150', año: 2021, placas: 'GHI-789' },
  ];

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>🚗 Vehículos</h1>
        <button className="btn-primary">
          <span>+</span> Registrar Vehículo
        </button>
      </div>

      <div className="content-box">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Año</th>
                <th>Placas</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vehiculos.map((vehiculo) => (
                <tr key={vehiculo.id}>
                  <td><strong>#{vehiculo.id}</strong></td>
                  <td>{vehiculo.cliente}</td>
                  <td>{vehiculo.marca}</td>
                  <td>{vehiculo.modelo}</td>
                  <td>{vehiculo.año}</td>
                  <td><span className="badge-plate">{vehiculo.placas}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Ver">👁️</button>
                      <button className="btn-icon" title="Editar">✏️</button>
                      <button className="btn-icon" title="Eliminar">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .content-box {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: rgba(229, 9, 20, 0.1);
        }

        .data-table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
        }

        .data-table td {
          padding: 16px;
          border-top: 1px solid #2a2a2a;
          font-size: 14px;
        }

        .data-table tbody tr:hover {
          background: rgba(229, 9, 20, 0.05);
        }

        .badge-plate {
          background: rgba(33, 150, 243, 0.2);
          color: #2196F3;
          padding: 6px 12px;
          border-radius: 6px;
          font-weight: 700;
          font-family: monospace;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .btn-icon {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 6px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #E50914;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}

// Servicios Component
function Servicios() {
  const servicios = [
    { id: 1, nombre: 'Cambio de aceite', descripcion: 'Cambio de aceite y filtro', precio: 450 },
    { id: 2, nombre: 'Frenos completos', descripcion: 'Revisión y cambio de frenos', precio: 1200 },
    { id: 3, nombre: 'Alineación y balanceo', descripcion: 'Alineación y balanceo de llantas', precio: 350 },
  ];

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>🔧 Servicios</h1>
        <button className="btn-primary">
          <span>+</span> Nuevo Servicio
        </button>
      </div>

      <div className="services-grid">
        {servicios.map((servicio) => (
          <div key={servicio.id} className="service-card">
            <div className="service-icon">🔧</div>
            <h3>{servicio.nombre}</h3>
            <p>{servicio.descripcion}</p>
            <div className="service-price">${servicio.precio.toFixed(2)}</div>
            <div className="service-actions">
              <button className="btn-secondary">Editar</button>
              <button className="btn-danger">Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }

        .service-card {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
          transition: all 0.3s;
        }

        .service-card:hover {
          transform: translateY(-4px);
          border-color: #E50914;
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.2);
        }

        .service-icon {
          width: 64px;
          height: 64px;
          background: rgba(229, 9, 20, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          margin-bottom: 20px;
        }

        .service-card h3 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .service-card p {
          color: #999;
          font-size: 14px;
          margin-bottom: 16px;
        }

        .service-price {
          font-size: 32px;
          font-weight: 900;
          color: #E50914;
          margin-bottom: 20px;
        }

        .service-actions {
          display: flex;
          gap: 12px;
        }

        .btn-secondary, .btn-danger {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-secondary {
          background: rgba(33, 150, 243, 0.2);
          color: #2196F3;
        }

        .btn-secondary:hover {
          background: #2196F3;
          color: #fff;
        }

        .btn-danger {
          background: rgba(244, 67, 54, 0.2);
          color: #F44336;
        }

        .btn-danger:hover {
          background: #F44336;
          color: #fff;
        }
      `}</style>
    </div>
  );
}

// Empleados Component
function Empleados() {
  const empleados = [
    { id: 1, nombre: 'Roberto Méndez', especialidad: 'Mecánico General', telefono: '555-0201' },
    { id: 2, nombre: 'Laura Sánchez', especialidad: 'Electricista Automotriz', telefono: '555-0202' },
    { id: 3, nombre: 'Miguel Torres', especialidad: 'Especialista en Transmisiones', telefono: '555-0203' },
  ];

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>👨‍🔧 Empleados</h1>
        <button className="btn-primary">
          <span>+</span> Nuevo Empleado
        </button>
      </div>

      <div className="employees-grid">
        {empleados.map((empleado) => (
          <div key={empleado.id} className="employee-card">
            <div className="employee-avatar">👨‍🔧</div>
            <h3>{empleado.nombre}</h3>
            <div className="employee-specialty">{empleado.especialidad}</div>
            <div className="employee-contact">
              <span>📞</span> {empleado.telefono}
            </div>
            <div className="employee-actions">
              <button className="btn-icon">✏️</button>
              <button className="btn-icon">🗑️</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .employees-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }

        .employee-card {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
          text-align: center;
          transition: all 0.3s;
        }

        .employee-card:hover {
          transform: translateY(-4px);
          border-color: #E50914;
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.2);
        }

        .employee-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          margin: 0 auto 20px;
        }

        .employee-card h3 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .employee-specialty {
          background: rgba(229, 9, 20, 0.2);
          color: #E50914;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 16px;
        }

        .employee-contact {
          color: #999;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .employee-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
        }

        .btn-icon {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 8px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 18px;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #E50914;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}

// OrdenesServicio Component
function OrdenesServicio() {
  const ordenes = [
    { id: 'ORD-2401', fecha: '2024-11-02', cliente: 'Juan Pérez', vehiculo: 'Toyota Corolla', empleado: 'Roberto Méndez', estado: 'En proceso', total: 450 },
    { id: 'ORD-2402', fecha: '2024-11-01', cliente: 'María García', vehiculo: 'Honda Civic', empleado: 'Laura Sánchez', estado: 'Completado', total: 1200 },
    { id: 'ORD-2403', fecha: '2024-11-02', cliente: 'Carlos López', vehiculo: 'Ford F-150', empleado: 'Miguel Torres', estado: 'Pendiente', total: 2500 },
  ];

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>📋 Órdenes de Servicio</h1>
        <button className="btn-primary">
          <span>+</span> Nueva Orden
        </button>
      </div>

      <div className="content-box">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Orden</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Vehículo</th>
                <th>Mecánico</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ordenes.map((orden) => (
                <tr key={orden.id}>
                  <td><strong>{orden.id}</strong></td>
                  <td>{orden.fecha}</td>
                  <td>{orden.cliente}</td>
                  <td>{orden.vehiculo}</td>
                  <td>{orden.empleado}</td>
                  <td><strong>${orden.total.toFixed(2)}</strong></td>
                  <td>
                    <span className={`badge badge-${orden.estado.toLowerCase().replace(' ', '-')}`}>
                      {orden.estado}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Ver">👁️</button>
                      <button className="btn-icon" title="Editar">✏️</button>
                      <button className="btn-icon" title="Imprimir">🖨️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .content-box {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: rgba(229, 9, 20, 0.1);
        }

        .data-table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
        }

        .data-table td {
          padding: 16px;
          border-top: 1px solid #2a2a2a;
          font-size: 14px;
        }

        .data-table tbody tr:hover {
          background: rgba(229, 9, 20, 0.05);
        }

        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .badge-en-proceso {
          background: rgba(255, 152, 0, 0.2);
          color: #FF9800;
        }

        .badge-completado {
          background: rgba(76, 175, 80, 0.2);
          color: #4CAF50;
        }

        .badge-pendiente {
          background: rgba(244, 67, 54, 0.2);
          color: #F44336;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .btn-icon {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 6px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #E50914;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}

// Facturas Component
function Facturas() {
  const facturas = [
    { id: 'FAC-001', orden: 'ORD-2402', fecha: '2024-11-01', cliente: 'María García', total: 1200, estado: 'Pagada' },
    { id: 'FAC-002', orden: 'ORD-2401', fecha: '2024-11-02', cliente: 'Juan Pérez', total: 450, estado: 'Pendiente' },
  ];

  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>🧾 Facturas</h1>
        <button className="btn-primary">
          <span>+</span> Nueva Factura
        </button>
      </div>

      <div className="content-box">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Factura</th>
                <th>ID Orden</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {facturas.map((factura) => (
                <tr key={factura.id}>
                  <td><strong>{factura.id}</strong></td>
                  <td>{factura.orden}</td>
                  <td>{factura.fecha}</td>
                  <td>{factura.cliente}</td>
                  <td><strong className="total-amount">${factura.total.toFixed(2)}</strong></td>
                  <td>
                    <span className={`badge badge-${factura.estado.toLowerCase()}`}>
                      {factura.estado}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="Ver">👁️</button>
                      <button className="btn-icon" title="Descargar PDF">📄</button>
                      <button className="btn-icon" title="Enviar">📧</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .btn-primary {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .content-box {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: rgba(229, 9, 20, 0.1);
        }

        .data-table th {
          padding: 16px;
          text-align: left;
          font-size: 13px;
          font-weight: 700;
          color: #999;
          text-transform: uppercase;
        }

        .data-table td {
          padding: 16px;
          border-top: 1px solid #2a2a2a;
          font-size: 14px;
        }

        .data-table tbody tr:hover {
          background: rgba(229, 9, 20, 0.05);
        }

        .total-amount {
          color: #4CAF50;
          font-size: 16px;
        }

        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .badge-pagada {
          background: rgba(76, 175, 80, 0.2);
          color: #4CAF50;
        }

        .badge-pendiente {
          background: rgba(255, 152, 0, 0.2);
          color: #FF9800;
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        .btn-icon {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 6px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.2s;
        }

        .btn-icon:hover {
          background: #E50914;
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}

// Reportes Component
function Reportes() {
  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>📊 Reportes y Estadísticas</h1>
      </div>

      <div className="reports-grid">
        <div className="report-card">
          <div className="report-icon">📈</div>
          <h3>Ingresos Mensuales</h3>
          <div className="report-value">$45,280</div>
          <div className="report-change positive">+12.5% vs mes anterior</div>
        </div>

        <div className="report-card">
          <div className="report-icon">🔧</div>
          <h3>Servicios Realizados</h3>
          <div className="report-value">156</div>
          <div className="report-change positive">+8.3% vs mes anterior</div>
        </div>

        <div className="report-card">
          <div className="report-icon">⏱️</div>
          <h3>Tiempo Promedio</h3>
          <div className="report-value">2.5 hrs</div>
          <div className="report-change negative">-5.2% vs mes anterior</div>
        </div>

        <div className="report-card">
          <div className="report-icon">⭐</div>
          <h3>Satisfacción</h3>
          <div className="report-value">4.8/5</div>
          <div className="report-change positive">+0.3 vs mes anterior</div>
        </div>
      </div>

      <div className="content-box" style={{ marginTop: '32px' }}>
        <h3 style={{ marginBottom: '20px' }}>Generar Reportes</h3>
        <div className="report-buttons">
          <button className="report-btn">
            <span>📄</span>
            Reporte de Ventas
          </button>
          <button className="report-btn">
            <span>👥</span>
            Reporte de Clientes
          </button>
          <button className="report-btn">
            <span>🔧</span>
            Reporte de Servicios
          </button>
          <button className="report-btn">
            <span>👨‍🔧</span>
            Reporte de Empleados
          </button>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .reports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
        }

        .report-card {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
          transition: all 0.3s;
        }

        .report-card:hover {
          transform: translateY(-4px);
          border-color: #E50914;
          box-shadow: 0 8px 32px rgba(229, 9, 20, 0.2);
        }

        .report-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .report-card h3 {
          font-size: 16px;
          color: #999;
          margin-bottom: 12px;
        }

        .report-value {
          font-size: 36px;
          font-weight: 900;
          color: #E50914;
          margin-bottom: 8px;
        }

        .report-change {
          font-size: 13px;
          font-weight: 600;
        }

        .report-change.positive {
          color: #4CAF50;
        }

        .report-change.negative {
          color: #F44336;
        }

        .content-box {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .report-buttons {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .report-btn {
          background: rgba(229, 9, 20, 0.1);
          border: 1px solid rgba(229, 9, 20, 0.3);
          border-radius: 12px;
          padding: 20px;
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s;
        }

        .report-btn span {
          font-size: 24px;
        }

        .report-btn:hover {
          background: #E50914;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }
      `}</style>
    </div>
  );
}

// Configuracion Component
function Configuracion() {
  return (
    <div className="page-content">
      <div className="page-header-small">
        <h1>⚙️ Configuración</h1>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <h3>🏢 Información del Taller</h3>
          <div className="settings-form">
            <div className="form-group">
              <label>Nombre del Taller</label>
              <input type="text" defaultValue="Taller Mecánico Premium" />
            </div>
            <div className="form-group">
              <label>Dirección</label>
              <input type="text" defaultValue="Av. Principal #123, Ciudad" />
            </div>
            <div className="form-group">
              <label>Teléfono</label>
              <input type="text" defaultValue="555-0100" />
            </div>
            <button className="btn-save">Guardar Cambios</button>
          </div>
        </div>

        <div className="settings-card">
          <h3>🔔 Notificaciones</h3>
          <div className="settings-list">
            <div className="setting-item">
              <div>
                <strong>Nuevas órdenes</strong>
                <p>Recibir notificaciones de nuevas órdenes</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <div>
                <strong>Órdenes completadas</strong>
                <p>Notificar cuando se completa una orden</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <div>
                <strong>Recordatorios</strong>
                <p>Recordatorios de mantenimiento</p>
              </div>
              <label className="switch">
                <input type="checkbox" />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>🎨 Apariencia</h3>
          <div className="settings-list">
            <div className="setting-item">
              <div>
                <strong>Modo oscuro</strong>
                <p>Usar tema oscuro en la aplicación</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>🔒 Seguridad</h3>
          <div className="settings-form">
            <button className="btn-secondary-full">Cambiar Contraseña</button>
            <button className="btn-secondary-full">Configurar Autenticación 2FA</button>
            <button className="btn-danger-full">Cerrar Todas las Sesiones</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .page-content {
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header-small {
          margin-bottom: 32px;
        }

        .page-header-small h1 {
          font-size: 36px;
          font-weight: 900;
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 24px;
        }

        .settings-card {
          background: #1a1a1a;
          border: 1px solid #333;
          border-radius: 16px;
          padding: 32px;
        }

        .settings-card h3 {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .settings-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 13px;
          color: #999;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-group input {
          background: #2a2a2a;
          border: 1px solid #333;
          border-radius: 8px;
          padding: 12px 16px;
          color: #fff;
          font-size: 15px;
        }

        .form-group input:focus {
          outline: none;
          border-color: #E50914;
        }

        .btn-save {
          background: linear-gradient(135deg, #E50914 0%, #b20710 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(229, 9, 20, 0.4);
        }

        .settings-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 20px;
          border-bottom: 1px solid #2a2a2a;
        }

        .setting-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .setting-item strong {
          font-size: 15px;
          display: block;
          margin-bottom: 4px;
        }

        .setting-item p {
          font-size: 13px;
          color: #666;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 28px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #333;
          transition: 0.4s;
          border-radius: 28px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 20px;
          width: 20px;
          left: 4px;
          bottom: 4px;
          background-color: #fff;
          transition: 0.4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: #E50914;
        }

        input:checked + .slider:before {
          transform: translateX(22px);
        }

        .btn-secondary-full, .btn-danger-full {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-secondary-full {
          background: rgba(33, 150, 243, 0.2);
          color: #2196F3;
        }

        .btn-secondary-full:hover {
          background: #2196F3;
          color: #fff;
        }

        .btn-danger-full {
          background: rgba(244, 67, 54, 0.2);
          color: #F44336;
        }

        .btn-danger-full:hover {
          background: #F44336;
          color: #fff;
        }

        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}