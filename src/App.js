import React, { useState } from 'react';
import { BrowserProvider, Contract } from 'ethers';
import CertTokenABI from './CertTokenABI.json';

const CONTRACT_ADDRESS = '0xcdE8cAB44F63CD3CdfF5B0E3eC7C7548BF4FC9a5';

function App() {
  const [file, setFile] = useState(null);
  const [computedHash, setComputedHash] = useState('');
  const [isMinted, setIsMinted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const computeHash = async (file) => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleUpload = async () => {
    setError('');
    if (!file) {
      setError('Please select a certificate file first.');
      return;
    }

    setLoading(true);
    try {
      const fileHash = await computeHash(file);
      setComputedHash(fileHash);

      if (!window.ethereum) {
        setError('MetaMask not detected. Please install MetaMask.');
        setLoading(false);
        return;
      }

      const provider = new BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CertTokenABI, signer);

      const addTx = await contract.addValidCertificate('0x' + fileHash);
      await addTx.wait();

      const userAddress = await signer.getAddress();
      const mintTx = await contract.mintCertificateToken('0x' + fileHash, userAddress);
      await mintTx.wait();

      setIsMinted(true);
    } catch (err) {
      console.error(err);
      setError('Transaction failed. Check MetaMask network or owner permissions.');
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      {/* HEADER GRADIENT */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>🎓 Certificate Verification DApp</h1>
        <p style={styles.headerSubtitle}>
          Upload your certificate & mint a verified blockchain token.
        </p>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Start Verification</h2>

        {/* Upload Box */}
        <div style={styles.uploadBox}>
          <label style={styles.uploadBtn}>
            📁 Select Certificate
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: 'none' }}
              onChange={(e) => {
                setFile(e.target.files[0]);
                setIsMinted(false);
                setComputedHash('');
                setError('');
              }}
            />
          </label>

          {file && <p style={styles.fileName}>📄 {file.name}</p>}
        </div>

        {/* HASH DISPLAY */}
        {computedHash && (
          <div style={styles.hashBox}>
            <strong style={styles.hashLabel}>Computed SHA-256 Hash:</strong>
            <p style={styles.hashText}>0x{computedHash}</p>
          </div>
        )}

        {/* BUTTON */}
        <button
          onClick={handleUpload}
          disabled={loading}
          style={loading ? styles.buttonDisabled : styles.button}
        >
          {loading ? 'Processing...' : 'Verify & Mint Token'}
        </button>

        {/* SUCCESS & ERROR */}
        {isMinted && <p style={styles.success}>🎉 Token minted! Check MetaMask.</p>}
        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

/* ---------- BEAUTIFUL UI STYLES ---------- */
const styles = {
  page: {
    fontFamily: 'Poppins, Inter, sans-serif',
    background: 'linear-gradient(135deg, #e3f2fd, #f5f7fa)',
    minHeight: '100vh',
    padding: '0',
  },

  header: {
    textAlign: 'center',
    padding: '50px 20px 20px',
    background: 'linear-gradient(135deg, #6366f1, #3b82f6, #06b6d4)',
    color: 'white',
    borderBottomLeftRadius: '40px',
    borderBottomRightRadius: '40px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
  },

  headerTitle: {
    fontSize: '32px',
    fontWeight: '700',
  },

  headerSubtitle: {
    fontSize: '15px',
    opacity: 0.9,
    marginTop: '8px',
  },

  card: {
    background: 'rgba(255, 255, 255, 0.75)',
    backdropFilter: 'blur(10px)',
    padding: '30px',
    width: '460px',
    margin: '30px auto',
    borderRadius: '20px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
  },

  cardTitle: {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '20px',
    textAlign: 'center',
    color: '#1e293b',
  },

  uploadBox: {
    border: '2px dashed #94a3b8',
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '14px',
    marginBottom: '20px',
    textAlign: 'center',
  },

  uploadBtn: {
    background: '#3b82f6',
    padding: '12px 20px',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    fontWeight: '600',
    display: 'inline-block',
    fontSize: '15px',
    transition: '0.3s',
  },

  fileName: {
    marginTop: '12px',
    color: '#1e293b',
    fontSize: '14px',
    fontWeight: '500',
  },

  hashBox: {
    background: '#eef2ff',
    padding: '15px',
    borderRadius: '12px',
    marginBottom: '20px',
  },

  hashLabel: {
    color: '#1e293b',
    fontSize: '14px',
  },

  hashText: {
    fontFamily: 'monospace',
    background: '#e0e7ff',
    padding: '10px',
    borderRadius: '8px',
    fontSize: '12px',
    marginTop: '6px',
    wordBreak: 'break-all',
  },

  button: {
    background: 'linear-gradient(135deg, #10b981, #22c55e)',
    color: 'white',
    border: 'none',
    padding: '14px 20px',
    width: '100%',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '17px',
    fontWeight: '600',
    transition: '0.3s',
    boxShadow: '0 4px 12px rgba(16,185,129,0.3)',
  },

  buttonDisabled: {
    background: '#94a3b8',
    color: 'white',
    padding: '14px 20px',
    width: '100%',
    borderRadius: '12px',
    border: 'none',
    fontSize: '17px',
  },

  success: {
    marginTop: '18px',
    color: '#16a34a',
    fontWeight: '600',
    textAlign: 'center',
  },

  error: {
    marginTop: '15px',
    color: '#ef4444',
    fontWeight: '600',
    textAlign: 'center',
  },
};

export default App;
