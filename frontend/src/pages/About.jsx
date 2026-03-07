import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const About = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    mealsRedistributed: 0,
    partnersConnected: 0,
    foodWasteReduced: 0,
  });

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflowX = "hidden";
    
    // Animate page load
    setTimeout(() => setIsVisible(true), 100);
    
    // Counter animation
    const animateCounters = () => {
      const targets = {
        mealsRedistributed: 1250,
        partnersConnected: 85,
        foodWasteReduced: 95,
      };
      
      Object.keys(targets).forEach(key => {
        let current = 0;
        const target = targets[key];
        const increment = target / 50;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }, 30);
      });
    };
    
    setTimeout(animateCounters, 500);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Welcome " + formData.name + " 🎉");
    setShowForm(false);
    setFormData({ name: "", email: "", role: "" });
  };

  const styles = {
    aboutContainer: {
      width: "100vw",
      minHeight: "100vh",
      padding: "80px 0 40px",
      background: "#ffffff",
      boxSizing: "border-box",
      fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif",
      position: "relative",
      overflow: "hidden",
    },

    backgroundShapes: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 0,
      overflow: "hidden",
    },

    shape1: {
      position: "absolute",
      top: "8%",
      left: "8%",
      width: "320px",
      height: "320px",
      borderRadius: "50%",
      background: "linear-gradient(120deg, #FFEDD5 0%, #FED7AA 100%)",
      opacity: 0.50,
      animation: "float 7s ease-in-out infinite",
    },

    shape2: {
      position: "absolute",
      top: "65%",
      right: "10%",
      width: "220px",
      height: "220px",
      borderRadius: "40px",
      background: "linear-gradient(120deg, #FFF7ED 0%, #FFEDD5 100%)",
      opacity: 0.60,
      animation: "float 5s ease-in-out infinite reverse",
      transform: "rotate(35deg)",
    },

    contentWrapper: {
      position: "relative",
      zIndex: 1,
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 16px",
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? "translateY(0)" : "translateY(50px)",
      transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)",
    },

    hero: {
      textAlign: "center",
      marginBottom: "60px",
    },

    aboutCard: {
      width: "100%",
      padding: "48px 28px 40px",
      borderRadius: "28px",
      background: "rgba(255,255,255,0.98)",
      backdropFilter: "blur(28px)",
      WebkitBackdropFilter: "blur(28px)",
      boxShadow: "0 12px 48px rgba(180, 200, 255, 0.13), 0 1.5px 0 rgba(255,255,255,0.7)",
      color: "#25324b",
      textAlign: "center",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      border: "1.5px solid rgba(200,220,255,0.13)",
    },

    heroTitle: {
      fontSize: "3.2rem",
      fontWeight: 900,
      marginBottom: "18px",
      color: "#1C1917",
      letterSpacing: "-0.01em",
    },

    heroSubtitle: {
      fontSize: "1.18rem",
      fontWeight: 400,
      color: "#78716C",
      marginBottom: "32px",
      lineHeight: 1.7,
      maxWidth: "540px",
      margin: "0 auto 32px",
    },

    heading: {
      fontSize: "2.2rem",
      fontWeight: 700,
      marginBottom: "22px",
      color: "#F97316",
      position: "relative",
    },

    paragraph: {
      fontSize: "1.08rem",
      lineHeight: 1.8,
      marginBottom: "32px",
      color: "#57534E",
      maxWidth: "700px",
      margin: "0 auto 32px",
    },

    statsSection: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "30px",
      marginBottom: "60px",
      padding: "40px",
      borderRadius: "20px",
      background: "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)",
      border: "1px solid #FED7AA",
    },

    statCard: {
      textAlign: "center",
      padding: "20px",
      borderRadius: "15px",
      background: "rgba(255,255,255,0.96)",
      boxShadow: "0 10px 30px rgba(249,115,22,0.08)",
      transition: "box-shadow 0.3s, transform 0.3s",
      border: "1px solid #FFEDD5",
    },

    statNumber: {
      fontSize: "2.5rem",
      fontWeight: "800",
      color: "#F97316",
      marginBottom: "5px",
      display: "block",
    },

    statLabel: {
      fontSize: "1rem",
      color: "#78716C",
      fontWeight: "600",
    },

    featureGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
      marginTop: "50px",
    },

    featureCard: {
      padding: "30px",
      borderRadius: "20px",
      background: "#FFF7ED",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
      boxShadow: "0 4px 20px rgba(249,115,22,0.08)",
      fontWeight: "600",
      color: "#1C1917",
      position: "relative",
      overflow: "hidden",
      border: "1px solid #FFEDD5",
    },

    featureIcon: {
      fontSize: "2.5rem",
      marginBottom: "15px",
      display: "block",
    },

    featureTitle: {
      fontSize: "1.3rem",
      fontWeight: "700",
      marginBottom: "10px",
      color: "#1C1917",
    },

    featureDescription: {
      fontSize: "0.95rem",
      color: "#78716C",
      lineHeight: "1.5",
    },

    impactBox: {
      marginTop: "60px",
      padding: "40px",
      borderRadius: "25px",
      background: "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)",
      fontWeight: "600",
      fontSize: "1.2rem",
      boxShadow: "0 8px 32px rgba(249,115,22,0.10)",
      transition: "all 0.4s ease",
      color: "#44403C",
      position: "relative",
      overflow: "hidden",
      border: "1px solid #FED7AA",
      lineHeight: "1.8",
    },

    impactIcon: {
      fontSize: "3rem",
      marginBottom: "20px",
      display: "block",
    },

    button: {
      marginTop: "50px",
      padding: "18px 50px",
      borderRadius: "50px",
      border: "none",
      background: "linear-gradient(90deg, #F97316 0%, #EA580C 100%)",
      color: "#fff",
      fontWeight: "700",
      fontSize: "1.1rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 8px 24px rgba(249,115,22,0.35)",
      position: "relative",
      overflow: "hidden",
    },

    buttonRipple: {
      position: "absolute",
      top: "50%",
      left: "50%",
      width: "0",
      height: "0",
      borderRadius: "50%",
      background: "rgba(255,255,255,0.3)",
      transform: "translate(-50%, -50%)",
      transition: "all 0.6s ease",
    },

    /* Modal */
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    },

    modal: {
      width: "90%",
      maxWidth: "500px",
      padding: "45px",
      borderRadius: "25px",
      background: "#ffffff",
      boxShadow: "0 25px 70px rgba(249,115,22,0.20)",
      color: "#1C1917",
      position: "relative",
      animation: "popup 0.3s ease",
      textAlign: "center",
      border: "1px solid #FFEDD5",
    },

    input: {
      width: "100%",
      padding: "14px",
      marginBottom: "16px",
      borderRadius: "12px",
      border: "1.5px solid #E7E5E4",
      outline: "none",
      fontSize: "1rem",
      background: "#ffffff",
      color: "#1C1917",
      transition: "border-color 0.3s ease",
      boxSizing: "border-box",
    },

    submitBtn: {
      width: "100%",
      padding: "14px",
      borderRadius: "50px",
      border: "none",
      background: "linear-gradient(90deg, #F97316, #EA580C)",
      color: "#fff",
      fontWeight: "700",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 8px 24px rgba(249,115,22,0.35)",
    },

    closeBtn: {
      position: "absolute",
      top: "18px",
      right: "25px",
      cursor: "pointer",
      fontSize: "1.3rem",
      color: "#A8A29E",
      transition: "0.3s",
    },
  };

  const features = [
    {
      icon: "🍽️",
      title: "Easy Food Listing",
      description: "Restaurants and individuals can easily list surplus food with photos, descriptions, and pickup details."
    },
    {
      icon: "🔍",
      title: "Real-time Browsing",
      description: "NGOs and individuals can browse available food donations in real-time with location-based search."
    },
    {
      icon: "📋",
      title: "Smart Request Management",
      description: "Automated request processing and notification system to ensure quick food distribution."
    },
    {
      icon: "🔐",
      title: "Secure Authentication",
      description: "Role-based access control ensuring donors and receivers have appropriate permissions."
    },
    {
      icon: "📊",
      title: "Impact Tracking",
      description: "Comprehensive dashboard showing donation history, impact metrics, and community statistics."
    },
    {
      icon: "📱",
      title: "Mobile-First Design",
      description: "Responsive design optimized for mobile devices to ensure accessibility on any platform."
    },
  ];

  return (
    <>
      <section style={styles.aboutContainer}>
        {/* Background Shapes */}
        <div style={styles.backgroundShapes}>
          <div style={styles.shape1}></div>
          <div style={styles.shape2}></div>
        </div>

        <div style={styles.contentWrapper}>
          {/* Hero Section */}
          <div style={styles.hero}>
            <h1 style={styles.heroTitle}>About FoodLink</h1>
            <p style={styles.heroSubtitle}>
              Bridging the gap between food surplus and hunger, creating sustainable communities through technology.
            </p>
          </div>

          {/* Main Content Card */}
          <div
            style={styles.aboutCard}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-10px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            <h2 style={styles.heading}>Our Mission</h2>

            <p style={styles.paragraph}>
              FoodLink is a revolutionary platform that connects restaurants, events, and individuals with NGOs and people in need. 
              We're committed to reducing food waste while ensuring no one in our community goes hungry. Through innovative technology 
              and compassionate action, we're building a sustainable future where excess food finds its way to those who need it most.
            </p>

            {/* Statistics Section */}
            <div style={styles.statsSection} className="stats-section">
              <div style={styles.statCard} className="stat-card">
                <span style={styles.statNumber}>{counters.mealsRedistributed}+</span>
                <span style={styles.statLabel}>Meals Redistributed</span>
              </div>
              <div style={styles.statCard} className="stat-card">
                <span style={styles.statNumber}>{counters.partnersConnected}+</span>
                <span style={styles.statLabel}>Partners Connected</span>
              </div>
              <div style={styles.statCard} className="stat-card">
                <span style={styles.statNumber}>{counters.foodWasteReduced}%</span>
                <span style={styles.statLabel}>Food Waste Reduced</span>
              </div>
            </div>

            {/* Features Grid */}
            <div style={styles.featureGrid} className="feature-grid">
              {features.map((feature, index) => (
                <div
                  key={index}
                  style={styles.featureCard}
                  className="feature-card"
                >
                  <span style={styles.featureIcon}>{feature.icon}</span>
                  <div style={styles.featureTitle}>{feature.title}</div>
                  <div style={styles.featureDescription}>{feature.description}</div>
                </div>
              ))}
            </div>

            {/* Impact Box */}
            <div
              style={styles.impactBox}
              className="impact-box"
            >
              <span style={styles.impactIcon}>🌍</span>
              Since our launch, FoodLink has become a cornerstone of community support, redistributing over {counters.mealsRedistributed} meals 
              and connecting {counters.partnersConnected}+ organizations. Together, we've reduced food waste by {counters.foodWasteReduced}% 
              in participating communities — proving that technology and compassion can create lasting change.
            </div>

            {/* CTA Button */}
            <button
              style={styles.button}
              className="about-btn"
              onClick={() => setShowForm(true)}
            >
              Join Our Mission 🚀
            </button>
          </div>
        </div>
      </section>

      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div
              style={styles.closeBtn}
              onClick={() => setShowForm(false)}
            onMouseEnter={(e) =>
                (e.currentTarget.style.color = "#F97316")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "#A8A29E")
              }
            >
              ✖
            </div>

            <h2
              style={{
                marginBottom: "25px",
                fontSize: "2rem",
                fontWeight: "800",
            color: "#F97316",
              }}
            >
              Join FoodLink
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                style={styles.input}
                type="text"
                name="name"
                placeholder="Enter Your Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                onFocus={(e) =>
                  (e.target.style.border = "2px solid #00f2fe")
                }
                onBlur={(e) =>
                  (e.target.style.border =
                    "2px solid rgba(255,255,255,0.3)")
                }
              />

              <input
                style={styles.input}
                type="email"
                name="email"
                placeholder="Enter Your Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                onFocus={(e) =>
                  (e.target.style.border = "2px solid #00f2fe")
                }
                onBlur={(e) =>
                  (e.target.style.border =
                    "2px solid rgba(255,255,255,0.3)")
                }
              />

              <select
                style={styles.input}
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="" style={{ color: "#000" }}>
                  Select Your Role
                </option>
                <option value="Donor" style={{ color: "#000" }}>
                  Donor
                </option>
                <option value="Receiver" style={{ color: "#000" }}>
                  Receiver
                </option>
                <option value="Volunteer" style={{ color: "#000" }}>
                  Volunteer
                </option>
              </select>

              <button
                type="submit"
                style={styles.submitBtn}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform =
                    "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform =
                    "scale(1)")
                }
              >
                Join Now 🚀
              </button>
            </form>
          </div>
        </div>
      )}

      <style>
        {`
          input::placeholder {
            color: rgba(80,80,80,0.7);
          }

          .stat-card:hover {
            box-shadow: 0 18px 40px rgba(249,115,22,0.15) !important;
            transform: translateY(-8px) scale(1.04) !important;
            transition: box-shadow 0.3s, transform 0.3s;
          }
          .feature-card:hover {
            background: #FFEDD5 !important;
            box-shadow: 0 25px 60px rgba(249,115,22,0.15) !important;
            transform: translateY(-10px) scale(1.04) !important;
            transition: box-shadow 0.3s, transform 0.3s, background 0.3s;
          }
          .impact-box:hover {
            box-shadow: 0 30px 80px rgba(249,115,22,0.18) !important;
            transform: scale(1.03) !important;
            transition: box-shadow 0.3s, transform 0.3s;
          }
          .about-btn:hover {
            background: linear-gradient(90deg, #EA580C, #C2410C) !important;
            transform: translateY(-4px) scale(1.05) !important;
            box-shadow: 0 20px 50px rgba(249,115,22,0.45) !important;
            transition: box-shadow 0.3s, transform 0.3s, background 0.3s;
          }

          @keyframes popup {
            from { 
              transform: scale(0.8) translateY(20px); 
              opacity: 0; 
            }
            to { 
              transform: scale(1) translateY(0); 
              opacity: 1; 
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(5deg);
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (max-width: 768px) {
            h1 {
              font-size: 2.5rem !important;
            }
            .hero-subtitle {
              font-size: 1.1rem !important;
              padding: 0 10px;
            }
            .stats-section {
              grid-template-columns: 1fr !important;
              gap: 20px !important;
              padding: 20px !important;
            }
            .feature-grid {
              grid-template-columns: 1fr !important;
              gap: 20px !important;
            }
            .about-card {
              padding: 30px 20px !important;
              margin: 0 10px;
            }
          }
        `}
      </style>
    </>
  );
};

export default About;
