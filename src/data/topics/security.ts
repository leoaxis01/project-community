// Security & Cybersecurity - Complete Resource Collection

export const securityResources = [
  // ========== NOTES (6) ==========
  {
    id: 'security-note-1',
    title: '🔐 Cybersecurity Fundamentals',
    content: `# Cybersecurity Basics

## What is Cybersecurity? 🛡️
Protecting systems, networks, and data from digital attacks!

## CIA Triad 🎯
- **Confidentiality** → Only authorized access
- **Integrity** → Data accuracy and trustworthiness
- **Availability** → Systems accessible when needed

## Common Threats 🚨
- Malware (viruses, trojans, ransomware)
- Phishing attacks
- SQL injection
- Cross-site scripting (XSS)
- DDoS attacks
- Man-in-the-middle attacks

## Security Layers 🏰
1. Physical security
2. Network security
3. Application security
4. Data security
5. User education

## Best Practices ✅
- Use strong passwords
- Enable 2FA/MFA
- Keep software updated
- Regular backups
- Principle of least privilege`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 823,
    downvotes: 22,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '14 min',
    tags: ['cybersecurity', 'fundamentals', 'security']
  },

  {
    id: 'security-note-2',
    title: '🔒 Web Application Security',
    content: `# Web Security Guide

## OWASP Top 10 🎯
1. Broken Access Control
2. Cryptographic Failures
3. Injection
4. Insecure Design
5. Security Misconfiguration
6. Vulnerable Components
7. Authentication Failures
8. Data Integrity Failures
9. Logging Failures
10. SSRF

## SQL Injection Prevention 💉
\`\`\`javascript
// ❌ Bad - vulnerable
const query = \`SELECT * FROM users WHERE id = \${userId}\`;

// ✅ Good - parameterized
const query = 'SELECT * FROM users WHERE id = ?';
db.query(query, [userId]);
\`\`\`

## XSS Prevention 🛡️
\`\`\`javascript
// Sanitize user input
import DOMPurify from 'dompurify';
const clean = DOMPurify.sanitize(userInput);

// Use Content Security Policy
res.setHeader('Content-Security-Policy', "default-src 'self'");
\`\`\`

## CSRF Protection 🔐
\`\`\`javascript
// Use CSRF tokens
app.use(csrf());
app.get('/form', (req, res) => {
  res.render('form', { csrfToken: req.csrfToken() });
});
\`\`\``,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 756,
    downvotes: 20,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '16 min',
    tags: ['web-security', 'owasp', 'vulnerabilities']
  },

  {
    id: 'security-note-3',
    title: '🔑 Authentication & Authorization',
    content: `# Auth Security Guide

## Authentication vs Authorization 🎯
- **Authentication** → Who are you? (Login)
- **Authorization** → What can you do? (Permissions)

## Password Security 🔒
\`\`\`javascript
// Hash passwords with bcrypt
const bcrypt = require('bcrypt');
const saltRounds = 10;

// Hash password
const hash = await bcrypt.hash(password, saltRounds);

// Verify password
const match = await bcrypt.compare(password, hash);
\`\`\`

## JWT Tokens 🎫
\`\`\`javascript
const jwt = require('jsonwebtoken');

// Create token
const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);

// Verify token
const decoded = jwt.verify(token, process.env.JWT_SECRET);
\`\`\`

## OAuth 2.0 🌐
Third-party authentication (Google, GitHub, etc.)

## Best Practices ✅
- Never store plain passwords
- Use strong hashing algorithms
- Implement rate limiting
- Enable MFA
- Secure session management`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 689,
    downvotes: 18,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['authentication', 'authorization', 'jwt']
  },

  {
    id: 'security-note-4',
    title: '🕵️ Ethical Hacking & Penetration Testing',
    content: `# Ethical Hacking Guide

## What is Ethical Hacking? 🎯
Authorized hacking to find vulnerabilities before bad actors do!

## Penetration Testing Phases 🔍
1. **Reconnaissance** → Gather information
2. **Scanning** → Identify vulnerabilities
3. **Gaining Access** → Exploit vulnerabilities
4. **Maintaining Access** → Establish persistence
5. **Covering Tracks** → Remove evidence
6. **Reporting** → Document findings

## Common Tools 🛠️
- **Nmap** → Network scanning
- **Metasploit** → Exploitation framework
- **Burp Suite** → Web app testing
- **Wireshark** → Network analysis
- **John the Ripper** → Password cracking
- **Kali Linux** → Pentesting OS

## Reconnaissance Example 🔎
\`\`\`bash
# Scan network
nmap -sV -sC target.com

# DNS enumeration
dig target.com ANY

# WHOIS lookup
whois target.com
\`\`\`

## Legal & Ethical ⚖️
- Always get written permission
- Stay within scope
- Don't cause damage
- Report responsibly`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 712,
    downvotes: 19,
    created_at: '2024-01-17',
    difficulty: 'advanced',
    readTime: '18 min',
    tags: ['ethical-hacking', 'pentesting', 'security']
  },

  {
    id: 'security-note-5',
    title: '🔐 Cryptography Essentials',
    content: `# Cryptography Guide

## What is Cryptography? 🔒
Science of securing information through encoding!

## Types of Encryption 🎯
- **Symmetric** → Same key for encrypt/decrypt (AES)
- **Asymmetric** → Public/private key pairs (RSA)
- **Hashing** → One-way function (SHA-256)

## Encryption Example 🔥
\`\`\`javascript
const crypto = require('crypto');

// Symmetric encryption (AES)
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

function encrypt(text) {
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

function decrypt(encrypted) {
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
\`\`\`

## Hashing 🔐
\`\`\`javascript
// SHA-256 hash
const hash = crypto
  .createHash('sha256')
  .update('password')
  .digest('hex');
\`\`\`

## Use Cases 💡
- Secure communication (HTTPS/TLS)
- Password storage
- Digital signatures
- Blockchain`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 645,
    downvotes: 17,
    created_at: '2024-01-16',
    difficulty: 'intermediate',
    readTime: '17 min',
    tags: ['cryptography', 'encryption', 'security']
  },

  {
    id: 'security-note-6',
    title: '🛡️ Network Security',
    content: `# Network Security Guide

## Network Security Basics 🌐
Protecting network infrastructure and data in transit!

## Key Concepts 🎯
- **Firewall** → Filter traffic
- **VPN** → Secure remote access
- **IDS/IPS** → Intrusion detection/prevention
- **DMZ** → Demilitarized zone
- **NAT** → Network address translation

## Firewall Rules 🔥
\`\`\`bash
# Allow HTTP/HTTPS
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT

# Block specific IP
iptables -A INPUT -s 192.168.1.100 -j DROP

# Default deny
iptables -P INPUT DROP
\`\`\`

## SSL/TLS 🔒
Secure communication over networks

## Best Practices ✅
- Segment networks
- Use strong encryption
- Monitor traffic
- Regular security audits
- Keep systems patched`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 598,
    downvotes: 16,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '16 min',
    tags: ['network-security', 'firewall', 'vpn']
  },

  // ========== LABS (5) ==========
  {
    id: 'security-lab-1',
    title: '🧪 Build Secure Authentication System',
    content: `# Secure Auth Lab

## What You'll Build 🔐
Complete authentication system with best practices!

## Features
- Password hashing (bcrypt)
- JWT tokens
- Refresh tokens
- Rate limiting
- Email verification
- Password reset
- 2FA (optional)

## Security Features
- Input validation
- SQL injection prevention
- XSS protection
- CSRF tokens
- Secure session management`,
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 734,
    downvotes: 19,
    created_at: '2024-01-14',
    difficulty: 'intermediate',
    readTime: '45 min',
    tags: ['authentication', 'security', 'jwt']
  },

  {
    id: 'security-lab-2',
    title: '🧪 Web Vulnerability Scanner',
    content: `# Security Scanner Lab

## What You'll Build 🔍
Tool to scan websites for common vulnerabilities!

## Checks
- SQL injection
- XSS vulnerabilities
- CSRF protection
- Security headers
- SSL/TLS configuration
- Outdated software

## Tech Stack
- Python
- Requests library
- BeautifulSoup
- Regular expressions`,
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2024-01-13',
    difficulty: 'advanced',
    readTime: '50 min',
    tags: ['vulnerability', 'scanner', 'pentesting']
  },

  {
    id: 'security-lab-3',
    title: '🧪 Implement End-to-End Encryption',
    content: `# E2E Encryption Lab

## What You'll Build 🔒
Secure messaging with end-to-end encryption!

## Features
- RSA key pair generation
- Message encryption/decryption
- Digital signatures
- Key exchange
- Secure storage

## Learning Goals
- Asymmetric cryptography
- Key management
- Secure communication
- Digital signatures`,
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 623,
    downvotes: 17,
    created_at: '2024-01-12',
    difficulty: 'advanced',
    readTime: '55 min',
    tags: ['encryption', 'cryptography', 'e2e']
  },

  {
    id: 'security-lab-4',
    title: '🧪 Network Traffic Analyzer',
    content: `# Network Analysis Lab

## What You'll Build 🌐
Tool to capture and analyze network traffic!

## Features
- Packet capture
- Protocol analysis
- Traffic visualization
- Anomaly detection
- Report generation

## Tools
- Wireshark
- tcpdump
- Python (scapy)`,
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 589,
    downvotes: 16,
    created_at: '2024-01-11',
    difficulty: 'advanced',
    readTime: '48 min',
    tags: ['network', 'analysis', 'wireshark']
  },

  {
    id: 'security-lab-5',
    title: '🧪 Password Strength Checker',
    content: `# Password Security Lab

## What You'll Build 🔑
Advanced password strength analyzer!

## Features
- Entropy calculation
- Common password detection
- Dictionary attack simulation
- Breach database check
- Strength recommendations

## Checks
- Length
- Complexity
- Common patterns
- Known breaches`,
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 556,
    downvotes: 15,
    created_at: '2024-01-10',
    difficulty: 'beginner',
    readTime: '30 min',
    tags: ['password', 'security', 'validation']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'security-quiz-1',
    title: '📝 Cybersecurity Fundamentals Quiz',
    content: `Test your knowledge of security basics and threats.`,
    type: 'quizzes',
    topic: 'Security',
    status: 'approved',
    upvotes: 478,
    downvotes: 13,
    created_at: '2024-01-09',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['cybersecurity', 'quiz', 'fundamentals']
  },

  {
    id: 'security-quiz-2',
    title: '📝 OWASP Top 10 Quiz',
    content: `Quiz on common web application vulnerabilities.`,
    type: 'quizzes',
    topic: 'Security',
    status: 'approved',
    upvotes: 512,
    downvotes: 14,
    created_at: '2024-01-08',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['owasp', 'web-security', 'quiz']
  },

  {
    id: 'security-quiz-3',
    title: '📝 Cryptography Knowledge Test',
    content: `Test your understanding of encryption and hashing.`,
    type: 'quizzes',
    topic: 'Security',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-07',
    difficulty: 'intermediate',
    readTime: '13 min',
    tags: ['cryptography', 'encryption', 'quiz']
  },

  {
    id: 'security-quiz-4',
    title: '📝 Ethical Hacking Quiz',
    content: `Quiz on penetration testing and ethical hacking.`,
    type: 'quizzes',
    topic: 'Security',
    status: 'approved',
    upvotes: 489,
    downvotes: 13,
    created_at: '2024-01-06',
    difficulty: 'advanced',
    readTime: '15 min',
    tags: ['ethical-hacking', 'pentesting', 'quiz']
  },

  {
    id: 'security-quiz-5',
    title: '📝 Network Security Quiz',
    content: `Test your knowledge of firewalls, VPNs, and network protection.`,
    type: 'quizzes',
    topic: 'Security',
    status: 'approved',
    upvotes: 423,
    downvotes: 11,
    created_at: '2024-01-05',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['network-security', 'firewall', 'quiz']
  },

  // ========== GAMES (5) ==========
  {
    id: 'security-game-1',
    title: '🎮 Vulnerability Hunter',
    content: `Find security vulnerabilities in code snippets!`,
    type: 'games',
    topic: 'Security',
    status: 'approved',
    upvotes: 567,
    downvotes: 15,
    created_at: '2024-01-04',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['vulnerabilities', 'game', 'code-review']
  },

  {
    id: 'security-game-2',
    title: '🎮 Phishing Detective',
    content: `Identify phishing emails and malicious links!`,
    type: 'games',
    topic: 'Security',
    status: 'approved',
    upvotes: 534,
    downvotes: 14,
    created_at: '2024-01-03',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['phishing', 'game', 'awareness']
  },

  {
    id: 'security-game-3',
    title: '🎮 Encryption Challenge',
    content: `Encrypt and decrypt messages using different algorithms!`,
    type: 'games',
    topic: 'Security',
    status: 'approved',
    upvotes: 498,
    downvotes: 13,
    created_at: '2024-01-02',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['encryption', 'game', 'cryptography']
  },

  {
    id: 'security-game-4',
    title: '🎮 Network Defense Simulator',
    content: `Defend network against various cyber attacks!`,
    type: 'games',
    topic: 'Security',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2024-01-01',
    difficulty: 'advanced',
    readTime: '25 min',
    tags: ['network', 'defense', 'game']
  },

  {
    id: 'security-game-5',
    title: '🎮 Password Cracker',
    content: `Learn password cracking techniques (ethically)!`,
    type: 'games',
    topic: 'Security',
    status: 'approved',
    upvotes: 545,
    downvotes: 15,
    created_at: '2023-12-31',
    difficulty: 'intermediate',
    readTime: '20 min',
    tags: ['password', 'cracking', 'game']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'security-pres-1',
    title: '📊 Cybersecurity Career Roadmap',
    content: `Path from beginner to security professional.`,
    type: 'presentations',
    topic: 'Security',
    status: 'approved',
    upvotes: 756,
    downvotes: 20,
    created_at: '2023-12-30',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['career', 'roadmap', 'cybersecurity']
  },

  {
    id: 'security-pres-2',
    title: '📊 OWASP Top 10 Explained',
    content: `Visual guide to top web vulnerabilities.`,
    type: 'presentations',
    topic: 'Security',
    status: 'approved',
    upvotes: 712,
    downvotes: 19,
    created_at: '2023-12-29',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['owasp', 'vulnerabilities', 'web-security']
  },

  {
    id: 'security-pres-3',
    title: '📊 Security Certifications Guide',
    content: `CEH, CISSP, Security+, and more explained.`,
    type: 'presentations',
    topic: 'Security',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2023-12-28',
    difficulty: 'beginner',
    readTime: '14 min',
    tags: ['certifications', 'career', 'security']
  },

  {
    id: 'security-pres-4',
    title: '📊 Incident Response Playbook',
    content: `How to respond to security incidents effectively.`,
    type: 'presentations',
    topic: 'Security',
    status: 'approved',
    upvotes: 645,
    downvotes: 17,
    created_at: '2023-12-27',
    difficulty: 'advanced',
    readTime: '16 min',
    tags: ['incident-response', 'security', 'playbook']
  },

  {
    id: 'security-pres-5',
    title: '📊 Zero Trust Architecture',
    content: `Modern security model for cloud-native applications.`,
    type: 'presentations',
    topic: 'Security',
    status: 'approved',
    upvotes: 623,
    downvotes: 16,
    created_at: '2023-12-26',
    difficulty: 'advanced',
    readTime: '17 min',
    tags: ['zero-trust', 'architecture', 'security']
  },
];

export default securityResources;
