import React, {useEffect, useState} from "react";
import Header from "../components/header/Header";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import WorkExperience from "./workExperience/WorkExperience";
import Projects from "./projects/Projects";
import StartupProject from "./StartupProjects/StartupProject";
import Achievement from "./achievement/Achievement";
import Blogs from "./blogs/Blogs";
import Footer from "../components/footer/Footer";
import Talks from "./talks/Talks";
import Podcast from "./podcast/Podcast";
import Education from "./education/Education";
import ScrollToTopButton from "./topbutton/Top";
import Twitter from "./twitter-embed/twitter";
import Profile from "./profile/Profile";
import SplashScreen from "./splashScreen/SplashScreen";
import {splashScreen} from "../portfolio";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import "./Main.scss";



  



// 🎥 Video Resume Component
const VideoResume = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(() => {
    return localStorage.getItem('videoResumeUrl') || null;
  });
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check if file is a video
      if (!file.type.startsWith('video/')) {
        alert('Please upload a video file (MP4, WebM, MOV, etc.)');
        return;
      }

      // Check file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        alert('Video file must be smaller than 50MB');
        return;
      }

      setVideoFile(file);
      simulateUpload(file);
    }
  };

  // Simulate upload process (in real app, you'd upload to a server)
  const simulateUpload = (file) => {
    setIsUploading(true);
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Create object URL for the video
          const url = URL.createObjectURL(file);
          setVideoUrl(url);
          localStorage.setItem('videoResumeUrl', url);
          localStorage.setItem('videoResumeName', file.name);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const removeVideo = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoUrl(null);
    setVideoFile(null);
    localStorage.removeItem('videoResumeUrl');
    localStorage.removeItem('videoResumeName');
  };

  const downloadVideo = () => {
    if (videoUrl && videoFile) {
      const a = document.createElement('a');
      a.href = videoUrl;
      a.download = videoFile.name || 'video-resume.mp4';
      a.click();
    }
  };

  return (
    <>
      {/* Video Resume Button */}
      <button 
        onClick={() => setIsVisible(!isVisible)}
        style={{
          position: 'fixed',
          bottom: '140px',
          right: '20px',
          background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
          color: 'white',
          padding: '12px 18px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: '600',
          zIndex: 1000,
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          border: 'none'
        }}
      >
        🎥 Video Resume
      </button>

      {/* Video Resume Panel */}
      {isVisible && (
        <div style={{
          position: 'fixed',
          bottom: '190px',
          right: '20px',
          background: 'white',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          zIndex: 1002,
          width: '350px',
          maxHeight: '80vh',
          overflow: 'auto',
          border: '2px solid #e2e8f0'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            paddingBottom: '10px',
            borderBottom: '2px solid #ff6b6b'
          }}>
            <h4 style={{ margin: 0, color: '#333' }}>Video Resume</h4>
            <button 
              onClick={() => setIsVisible(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '18px',
                cursor: 'pointer',
                color: '#666'
              }}
            >
              ✕
            </button>
          </div>

          {!videoUrl ? (
            // Upload Section
            <div style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '15px',
                opacity: 0.7
              }}>
                🎬
              </div>
              
              <h5 style={{ margin: '0 0 10px 0', color: '#333' }}>
                Upload Your Video Resume
              </h5>
              
              <p style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginBottom: '20px',
                lineHeight: '1.4'
              }}>
                Showcase your personality and communication skills with a video resume
              </p>

              {isUploading ? (
                <div style={{ marginBottom: '20px' }}>
                  <div style={{
                    background: '#f1f3f4',
                    borderRadius: '10px',
                    height: '8px',
                    marginBottom: '10px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                      height: '100%',
                      width: `${uploadProgress}%`,
                      transition: 'width 0.3s ease',
                      borderRadius: '10px'
                    }} />
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    Uploading... {uploadProgress}%
                  </div>
                </div>
              ) : (
                <label style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                  color: 'white',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease'
                }}>
                  📁 Choose Video File
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}

              <div style={{ 
                marginTop: '15px',
                fontSize: '10px', 
                color: '#999',
                textAlign: 'center'
              }}>
                Supported: MP4, WebM, MOV • Max: 50MB
              </div>
            </div>
          ) : (
            // Video Display Section
            <div>
              <div style={{ marginBottom: '15px' }}>
                <video
                  controls
                  style={{
                    width: '100%',
                    borderRadius: '10px',
                    backgroundColor: '#000'
                  }}
                >
                  <source src={videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div style={{ 
                fontSize: '12px', 
                color: '#666',
                marginBottom: '15px',
                textAlign: 'center'
              }}>
                {localStorage.getItem('videoResumeName') || 'Your Video Resume'}
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button 
                  onClick={downloadVideo}
                  style={{
                    padding: '8px 16px',
                    background: '#00b894',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}
                >
                  📥 Download
                </button>
                
                <button 
                  onClick={removeVideo}
                  style={{
                    padding: '8px 16px',
                    background: '#ff6b6b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}
                >
                  🗑️ Remove
                </button>
              </div>

              <div style={{ 
                marginTop: '15px',
                padding: '10px',
                background: '#e3f2fd',
                borderRadius: '8px',
                border: '1px solid #bbdefb'
              }}>
                <div style={{ 
                  fontSize: '11px', 
                  color: '#1976d2',
                  textAlign: 'center'
                }}>
                  💡 Tip: Keep your video under 2 minutes for best impact!
                </div>
              </div>
            </div>
          )}

          {/* Video Resume Tips */}
          {!videoUrl && !isUploading && (
            <div style={{ 
              marginTop: '20px',
              padding: '15px',
              background: '#fff3e0',
              borderRadius: '8px',
              border: '1px solid #ffe0b2'
            }}>
              <h6 style={{ margin: '0 0 8px 0', color: '#e65100', fontSize: '12px' }}>
                Video Resume Tips:
              </h6>
              <ul style={{ 
                margin: 0, 
                paddingLeft: '15px',
                fontSize: '11px',
                color: '#e65100',
                lineHeight: '1.4'
              }}>
                <li>Introduce yourself professionally</li>
                <li>Highlight key skills and achievements</li>
                <li>Maintain eye contact with the camera</li>
                <li>Keep it under 2 minutes</li>
                <li>Use good lighting and clear audio</li>
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Overlay */}
      {isVisible && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.1)',
            zIndex: 1001
          }}
          onClick={() => setIsVisible(false)}
        />
      )}
    </>
  );
};

// 📝 Quick Notes Component
const QuickNotes = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem('portfolioNotes') || '';
  });

  const saveNotes = (text) => {
    setNotes(text);
    localStorage.setItem('portfolioNotes', text);
  };

  const clearNotes = () => {
    setNotes('');
    localStorage.removeItem('portfolioNotes');
  };

  return (
    <>
      {/* Notes Button */}
      <button 
        onClick={() => setIsVisible(!isVisible)}
        style={{
          position: 'fixed',
          bottom: '80px',
          right: '20px',
          background: 'linear-gradient(135deg, #f093fb, #f5576c)',
          color: 'white',
          padding: '12px 18px',
          borderRadius: '25px',
          fontSize: '14px',
          fontWeight: '600',
          zIndex: 1000,
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          border: 'none'
        }}
      >
        📝 Notes
      </button>

      {/* Notes Panel */}
      {isVisible && (
        <div style={{
          position: 'fixed',
          bottom: '130px',
          right: '20px',
          background: 'white',
          padding: '20px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          zIndex: 1002,
          width: '300px',
          height: '250px',
          border: '2px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
            paddingBottom: '10px',
            borderBottom: '2px solid #f093fb'
          }}>
            <h4 style={{ margin: 0, color: '#333' }}>Quick Notes</h4>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={clearNotes}
                style={{
                  background: '#ff6b6b',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  cursor: 'pointer'
                }}
              >
                Clear
              </button>
              <button 
                onClick={() => setIsVisible(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '18px',
                  cursor: 'pointer',
                  color: '#666'
                }}
              >
                ✕
              </button>
            </div>
          </div>
          
          <textarea
            value={notes}
            onChange={(e) => saveNotes(e.target.value)}
            placeholder="Type your notes here...
• Project ideas
• Important reminders  
• Contact information
• Anything you want to remember!"
            style={{
              width: '100%',
              height: '150px',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              resize: 'none',
              fontFamily: 'inherit',
              flex: 1,
              lineHeight: '1.4'
            }}
          />
          
          <div style={{
            marginTop: '10px',
            fontSize: '11px',
            color: '#666',
            textAlign: 'center'
          }}>
            Notes are automatically saved
          </div>
        </div>
      )}

      {/* Overlay */}
      {isVisible && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.1)',
            zIndex: 1001
          }}
          onClick={() => setIsVisible(false)}
        />
      )}
    </>
  );
};

// Visitor Counter Component with Login Tracking
const VisitorCounter = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [visitorLogs, setVisitorLogs] = useState([]);

  useEffect(() => {
    // Get current count and logs from localStorage
    const currentCount = parseInt(localStorage.getItem('visitorCount') || '0');
    const newCount = currentCount + 1;
    
    // Create visitor log entry
    const visitorLog = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      count: newCount,
      userAgent: navigator.userAgent,
      screenSize: `${window.screen.width}x${window.screen.height}`,
      language: navigator.language,
      platform: navigator.platform
    };

    // Update state and localStorage
    setCount(newCount);
    
    const existingLogs = JSON.parse(localStorage.getItem('visitorLogs') || '[]');
    const updatedLogs = [...existingLogs, visitorLog];
    
    localStorage.setItem('visitorCount', newCount.toString());
    localStorage.setItem('visitorLogs', JSON.stringify(updatedLogs));
    setVisitorLogs(updatedLogs);
    
    // Show after a delay
    setTimeout(() => setIsVisible(true), 1000);
  }, []);

  const getVisitorCredentials = () => {
    const logs = JSON.parse(localStorage.getItem('visitorLogs') || '[]');
    return logs.map(log => ({
      id: log.id,
      visitNumber: log.count,
      dateTime: log.timestamp,
      device: log.platform,
      screen: log.screenSize,
      language: log.language
    }));
  };

  const clearLogs = () => {
    localStorage.removeItem('visitorLogs');
    localStorage.removeItem('visitorCount');
    setVisitorLogs([]);
    setCount(0);
    setShowCredentials(false);
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white',
        padding: '12px 18px',
        borderRadius: '25px',
        fontSize: '14px',
        fontWeight: '600',
        zIndex: 1000,
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
        transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
        opacity: isVisible ? 1 : 0,
        transition: 'all 0.5s ease-in-out',
        cursor: 'pointer',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.2)'
      }}
      onClick={() => setShowCredentials(!showCredentials)}
      >
        👁️ {count} Visitors
      </div>

      {/* Visitor Credentials Modal */}
      {showCredentials && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          padding: '30px',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          zIndex: 1001,
          maxWidth: '90vw',
          maxHeight: '80vh',
          overflow: 'auto',
          width: '500px',
          border: '1px solid rgba(255,255,255,0.3)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            borderBottom: '2px solid #667eea',
            paddingBottom: '10px'
          }}>
            <h3 style={{ 
              margin: 0, 
              color: '#333',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              📊 Visitor Analytics
            </h3>
            <button 
              onClick={() => setShowCredentials(false)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#666'
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              padding: '15px',
              borderRadius: '10px',
              textAlign: 'center',
              marginBottom: '15px'
            }}>
              <strong>Total Unique Visits: {count}</strong>
            </div>
          </div>

          <div style={{ maxHeight: '300px', overflow: 'auto' }}>
            <h4 style={{ color: '#555', marginBottom: '10px' }}>Recent Visits:</h4>
            {visitorLogs.slice(-10).reverse().map((log) => (
              <div key={log.id} style={{
                background: '#f8f9fa',
                padding: '12px',
                marginBottom: '8px',
                borderRadius: '8px',
                borderLeft: '4px solid #667eea'
              }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
                  #{log.count} • {log.timestamp}
                </div>
                <div style={{ fontSize: '11px', color: '#888' }}>
                  📱 {log.platform} • 🖥️ {log.screenSize} • 🌐 {log.language}
                </div>
              </div>
            ))}
            
            {visitorLogs.length === 0 && (
              <div style={{ 
                textAlign: 'center', 
                color: '#666', 
                padding: '20px',
                fontStyle: 'italic'
              }}>
                No visitor data yet
              </div>
            )}
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            marginTop: '20px',
            justifyContent: 'flex-end'
          }}>
            <button 
              onClick={clearLogs}
              style={{
                padding: '8px 16px',
                background: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Clear Data
            </button>
            <button 
              onClick={() => setShowCredentials(false)}
              style={{
                padding: '8px 16px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Overlay */}
      {showCredentials && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000
          }}
          onClick={() => setShowCredentials(false)}
        />
      )}
    </>
  );
};

// Login Component with inline styles
const LoginPage = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Reset login state when login component mounts
  useEffect(() => {
    localStorage.removeItem('isLoggedIn');
  }, []);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Track login attempt
    const loginAttempt = {
      id: Date.now(),
      timestamp: new Date().toLocaleString(),
      email: credentials.email,
      success: true
    };
    
    const loginLogs = JSON.parse(localStorage.getItem('loginLogs') || '[]');
    localStorage.setItem('loginLogs', JSON.stringify([...loginLogs, loginAttempt]));
    
    // Simple validation - always login for demo
    setTimeout(() => {
      onLogin(true);
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setCredentials({
      email: "demo@example.com",
      password: "demo123"
    });
  };

  // Inline styles
  const styles = {
    loginContainer: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Inter, sans-serif'
    },
    loginCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '40px',
      width: '100%',
      maxWidth: '400px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2)',
    },
    loginHeader: {
      textAlign: 'center',
      marginBottom: '30px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '20px'
    },
    logoIcon: {
      fontSize: '2rem'
    },
    title: {
      fontSize: '1.5rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: '0'
    },
    subtitle: {
      fontSize: '1.75rem',
      fontWeight: '600',
      color: '#1a202c',
      margin: '0 0 8px 0'
    },
    description: {
      color: '#718096',
      fontSize: '0.95rem',
      margin: '0'
    },
    formGroup: {
      marginBottom: '20px'
    },
    inputContainer: {
      position: 'relative'
    },
    input: {
      width: '100%',
      padding: '16px',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontSize: '1rem',
      background: 'white',
      transition: 'all 0.3s ease',
      boxSizing: 'border-box'
    },
    loginButton: {
      width: '100%',
      padding: '16px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    demoButton: {
      width: '100%',
      padding: '14px',
      background: 'transparent',
      color: '#667eea',
      border: '2px solid #667eea',
      borderRadius: '12px',
      fontSize: '0.95rem',
      fontWeight: '500',
      cursor: 'pointer',
      marginTop: '12px',
      transition: 'all 0.3s ease'
    },
    errorMessage: {
      background: '#fed7d7',
      color: '#c53030',
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '20px',
      textAlign: 'center',
      border: '1px solid #feb2b2'
    },
    spinner: {
      width: '18px',
      height: '18px',
      border: '2px solid transparent',
      borderTop: '2px solid white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    signupLink: {
      textAlign: 'center',
      marginTop: '24px',
      color: '#718096',
      fontSize: '0.95rem'
    },
    link: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: '500'
    }
  };

  // Add CSS animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={styles.loginContainer}>
      <div style={styles.loginCard}>
        {/* Header */}
        <div style={styles.loginHeader}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🚀</div>
            <h1 style={styles.title}>PortfolioPro</h1>
          </div>
          <h2 style={styles.subtitle}>Welcome Back!</h2>
          <p style={styles.description}>Sign in to access your amazing portfolio</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {error && <div style={styles.errorMessage}>{error}</div>}
          
          <div style={styles.formGroup}>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="Email Address"
              style={styles.input}
              required
            />
          </div>
          
          <div style={styles.formGroup}>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Password"
              style={styles.input}
              required
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            style={{
              ...styles.loginButton,
              opacity: isLoading ? 0.8 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div style={styles.spinner}></div>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          {/* Demo Button */}
          <button 
            type="button" 
            style={styles.demoButton}
            onClick={handleDemoLogin}
          >
            Try Demo Account
          </button>
        </form>

        {/* Sign Up Link */}
        <div style={styles.signupLink}>
          Don't have an account?{' '}
          <a href="#signup" style={styles.link}>Create one now</a>
        </div>
      </div>
    </div>
  );
};

const Main = () => {
  const darkPref = window.matchMedia("(prefers-color-scheme: dark)");
  const [isDark, setIsDark] = useLocalStorage("isDark", darkPref.matches);
  const [isShowingSplashAnimation, setIsShowingSplashAnimation] = useState(true);
  
  // DON'T use localStorage for login state - use regular state instead
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (splashScreen.enabled) {
      const splashTimer = setTimeout(
        () => setIsShowingSplashAnimation(false),
        splashScreen.duration
      );
      return () => {
        clearTimeout(splashTimer);
      };
    }
  }, []);

  // Clear any existing login state on component mount
  useEffect(() => {
    localStorage.removeItem('isLoggedIn');
  }, []);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  const handleLogin = (status) => {
    setIsLoggedIn(status);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('isLoggedIn');
  };

  return (
    <div className={isDark ? "dark-mode" : null}>
      <StyleProvider value={{isDark: isDark, changeTheme: changeTheme}}>
        {isShowingSplashAnimation && splashScreen.enabled ? (
          <SplashScreen />
        ) : !isLoggedIn ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <>
            <Header onLogout={handleLogout} />
            <Greeting />
            <Skills />
            <StackProgress />
            <Education />
            <WorkExperience />
            <Projects />
            <StartupProject />
            <Achievement />
            <Blogs />
            <Talks />
            <Twitter />
            <Podcast />
            <Profile />
            <Footer />
            <ScrollToTopButton />
            <VideoResume /> {/* ← ADDED VIDEO RESUME */}
            <QuickNotes />
            <VisitorCounter />
          </>
        )}
      </StyleProvider>
    </div>
  );
};

export default Main;