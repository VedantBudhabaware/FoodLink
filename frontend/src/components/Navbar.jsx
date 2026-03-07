
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const FOOD_CATEGORIES = [
  { label: "Cooked food", value: "cooked" },
  { label: "Raw groceries", value: "raw" },
  { label: "Bakery items", value: "bakery" },
  { label: "Event surplus", value: "event" },
  { label: "Packaged food", value: "packaged" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Food category filter state
  const [selectedCategory, setSelectedCategory] = useState("");

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setMenuOpen(false); // Close mobile menu on desktop
      }
    };

    handleResize(); // Check initial size
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLinkClick = () => {
    if (isMobile) {
      setMenuOpen(false); // Close menu when clicking a link on mobile
    }
  };

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#ffffff",
      padding: isMobile ? "12px 20px" : "12px 60px",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      boxShadow: "0 1px 0 #E7E5E4, 0 4px 16px rgba(0,0,0,0.06)",
      borderBottom: "1px solid #FFEDD5",
    },

    logo: {
      color: "#F97316",
      fontSize: isMobile ? "1.5rem" : "1.8rem",
      fontWeight: "800",
      textDecoration: "none",
      fontFamily: "Poppins, sans-serif",
      letterSpacing: "-0.02em",
    },

    navLinks: {
      display: isMobile ? "none" : "flex",
      alignItems: "center",
      gap: "28px",
    },

    filterContainer: {
      display: isMobile ? "none" : "flex",
      alignItems: "center",
      background: "linear-gradient(90deg, #F97316 0%, #EA580C 100%)",
      borderRadius: "28px",
      padding: "7px 20px 7px 16px",
      marginLeft: "20px",
      boxShadow: "0 2px 12px 0 rgba(249,115,22,0.20)",
      gap: "12px",
      transition: "box-shadow 0.2s",
      minWidth: "200px",
      position: "relative",
    },
    filterLabel: {
      color: "#fff",
      fontWeight: 700,
      fontSize: "0.95rem",
      marginRight: "6px",
      fontFamily: "Poppins, sans-serif",
      letterSpacing: "0.3px",
      display: "flex",
      alignItems: "center",
      gap: "5px",
    },
    filterSelect: {
      background: "#fff",
      color: "#EA580C",
      border: "none",
      borderRadius: "16px",
      padding: "6px 32px 6px 12px",
      fontSize: "0.9rem",
      fontFamily: "Poppins, sans-serif",
      outline: "none",
      cursor: "pointer",
      boxShadow: "0 1px 4px rgba(249,115,22,0.10)",
      appearance: "none",
      WebkitAppearance: "none",
      MozAppearance: "none",
      position: "relative",
      fontWeight: 600,
      transition: "box-shadow 0.2s",
    },
    filterSelectWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
    },
    filterArrow: {
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "#EA580C",
      fontSize: "0.9rem",
      opacity: 0.8,
    },

    link: {
      color: "#44403C",
      textDecoration: "none",
      fontSize: "0.95rem",
      fontWeight: "500",
      fontFamily: "Poppins, sans-serif",
      transition: "color 0.2s ease",
    },

    linkHover: {
      color: "#F97316",
    },

    loginBtn: {
      color: "#F97316",
      textDecoration: "none",
      fontSize: "0.95rem",
      fontWeight: "600",
      fontFamily: "Poppins, sans-serif",
      border: "2px solid #F97316",
      borderRadius: "8px",
      padding: "6px 18px",
      transition: "all 0.2s ease",
      background: "transparent",
    },

    registerBtn: {
      color: "#ffffff",
      textDecoration: "none",
      fontSize: "0.95rem",
      fontWeight: "600",
      fontFamily: "Poppins, sans-serif",
      border: "2px solid #F97316",
      borderRadius: "8px",
      padding: "6px 18px",
      transition: "all 0.2s ease",
      background: "linear-gradient(90deg, #F97316, #EA580C)",
      boxShadow: "0 2px 8px rgba(249,115,22,0.25)",
    },

    // Hamburger Button
    menuBtn: {
      display: isMobile ? "flex" : "none",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      width: "30px",
      height: "30px",
      cursor: "pointer",
      border: "none",
      background: "none",
      padding: 0,
    },

    hamburgerLine: {
      width: "25px",
      height: "3px",
      backgroundColor: "#F97316",
      margin: "2px 0",
      borderRadius: "2px",
      transition: "all 0.3s ease",
    },

    // Mobile Menu
    mobileMenu: {
      display: menuOpen && isMobile ? "flex" : "none",
      flexDirection: "column",
      backgroundColor: "#ffffff",
      padding: "20px",
      position: "fixed",
      top: "64px",
      left: 0,
      right: 0,
      gap: "4px",
      borderTop: "1px solid #FFEDD5",
      boxShadow: "0 8px 24px rgba(249,115,22,0.12)",
      zIndex: 999,
    },

    mobileLink: {
      color: "#44403C",
      textDecoration: "none",
      fontSize: "1rem",
      fontWeight: "500",
      fontFamily: "Poppins, sans-serif",
      padding: "12px 8px",
      borderBottom: "1px solid #FFEDD5",
      transition: "color 0.2s ease",
    },
  };

  return (
    <>
      <nav style={styles.navbar}>
        <Link to="/" style={styles.logo} onClick={handleLinkClick}>
          FoodLink
        </Link>

        {/* DESKTOP MENU */}
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link} onMouseEnter={(e) => e.target.style.color = styles.linkHover.color} onMouseLeave={(e) => e.target.style.color = styles.link.color}>
            Home
          </Link>
          <Link to="/about" style={styles.link} onMouseEnter={(e) => e.target.style.color = styles.linkHover.color} onMouseLeave={(e) => e.target.style.color = styles.link.color}>
            About
          </Link>
          <Link to="/features" style={styles.link} onMouseEnter={(e) => e.target.style.color = styles.linkHover.color} onMouseLeave={(e) => e.target.style.color = styles.link.color}>
            Features
          </Link>
          <Link to="/contact" style={styles.link} onMouseEnter={(e) => e.target.style.color = styles.linkHover.color} onMouseLeave={(e) => e.target.style.color = styles.link.color}>
            Contact
          </Link>
          <Link to="/dashboard" style={styles.link} onMouseEnter={(e) => e.target.style.color = styles.linkHover.color} onMouseLeave={(e) => e.target.style.color = styles.link.color}>
            Dashboard
          </Link>
          {/* Food Category Filter (Desktop) */}
          <div style={styles.filterContainer}>
            <span style={styles.filterLabel}>
              <span role="img" aria-label="Category">🍽️</span> Category
            </span>
            <div style={styles.filterSelectWrapper}>
              <select
                style={styles.filterSelect}
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                aria-label="Filter food category"
                onFocus={e => e.target.style.boxShadow = '0 0 0 2px rgba(249,115,22,0.3)'}
                onBlur={e => e.target.style.boxShadow = styles.filterSelect.boxShadow}
                onMouseOver={e => e.target.style.color = '#EA580C'}
                onMouseOut={e => e.target.style.color = styles.filterSelect.color}
              >
                <option value="">All</option>
                {FOOD_CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <span style={styles.filterArrow}>▼</span>
            </div>
          </div>
          <Link to="/login" style={styles.loginBtn}>
            Login
          </Link>
          <Link to="/register" style={styles.registerBtn}>
            Register
          </Link>
        </div>

        {/* HAMBURGER BUTTON */}
        <button
          style={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle mobile menu"
        >
          <div style={{
            ...styles.hamburgerLine,
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
          }}></div>
          <div style={{
            ...styles.hamburgerLine,
            opacity: menuOpen ? 0 : 1
          }}></div>
          <div style={{
            ...styles.hamburgerLine,
            transform: menuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
          }}></div>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div style={styles.mobileMenu}>
        <Link to="/" style={styles.mobileLink} onClick={handleLinkClick}>
          Home
        </Link>
        <Link to="/about" style={styles.mobileLink} onClick={handleLinkClick}>
          About
        </Link>
        <Link to="/features" style={styles.mobileLink} onClick={handleLinkClick}>
          Features
        </Link>
        <Link to="/contact" style={styles.mobileLink} onClick={handleLinkClick}>
          Contact
        </Link>
        <Link to="/terms-of-service" style={styles.mobileLink} onClick={handleLinkClick}>
          Terms of Service
        </Link>
        <Link to="/login" style={styles.mobileLink} onClick={handleLinkClick}>
          Login
        </Link>
        <Link to="/register" style={styles.mobileLink} onClick={handleLinkClick}>
          Register
        </Link>
        <Link to="/dashboard" style={styles.mobileLink} onClick={handleLinkClick}>
          Dashboard
        </Link>
        {/* Food Category Filter (Mobile) */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        background: "linear-gradient(90deg, #F97316 0%, #EA580C 100%)",
          borderRadius: "18px",
          padding: "12px 16px 14px 16px",
          marginTop: "10px",
          width: "100%",
          boxShadow: "0 2px 10px 0 rgba(249,115,22,0.15)",
        }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: "1.05rem", marginBottom: 7, fontFamily: "Poppins, sans-serif", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: 6 }}>
            <span role="img" aria-label="Category">🍽️</span> Category
          </span>
          <div style={{ position: "relative", width: "100%" }}>
            <select
              style={{
                background: "#fff",
                color: "#EA580C",
                border: "none",
                borderRadius: "12px",
                padding: "7px 36px 7px 12px",
                fontSize: "1rem",
                fontFamily: "Poppins, sans-serif",
                outline: "none",
                width: "100%",
                fontWeight: 600,
                boxShadow: "0 1px 4px rgba(249,115,22,0.10)",
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
                transition: "box-shadow 0.2s, color 0.2s",
              }}
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              aria-label="Filter food category"
              onFocus={e => e.target.style.boxShadow = '0 0 0 2px rgba(249,115,22,0.3)'}
              onBlur={e => e.target.style.boxShadow = '0 1px 4px rgba(249,115,22,0.10)'}
              onMouseOver={e => e.target.style.color = '#EA580C'}
              onMouseOut={e => e.target.style.color = '#EA580C'}
            >
              <option value="">All</option>
              {FOOD_CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
            <span style={{
              position: "absolute",
              right: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
              color: "#16a34a",
              fontSize: "1.1rem",
              opacity: 0.8,
            }}>▼</span>
          </div>
        </div>
      </div>

      {/* Overlay to close mobile menu when clicking outside */}
      {menuOpen && isMobile && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 998,
          }}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;

