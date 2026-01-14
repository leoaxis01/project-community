// Networking - Complete Resource Collection

export const networkingResources = [
  {
    id: 'net-note-1',
    title: '🌐 Computer Networking Fundamentals',
    content: `# Networking Basics

## OSI Model 📊
1. Physical - Cables, signals
2. Data Link - MAC addresses, switches
3. Network - IP addresses, routers
4. Transport - TCP/UDP, ports
5. Session - Connections
6. Presentation - Data format
7. Application - HTTP, FTP, DNS

## TCP/IP Model 🎯
- Application Layer
- Transport Layer (TCP/UDP)
- Internet Layer (IP)
- Network Access Layer

## IP Addressing 📍
- IPv4: 192.168.1.1
- IPv6: 2001:0db8:85a3::8a2e:0370:7334
- Subnetting and CIDR

## Common Protocols 🔥
- HTTP/HTTPS - Web
- FTP - File transfer
- SMTP - Email
- DNS - Domain names
- SSH - Secure shell`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 712,
    downvotes: 19,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['networking', 'osi', 'tcp-ip']
  },
  {
    id: 'net-note-2',
    title: '🔌 Network Protocols Deep Dive',
    content: `# Network Protocols

## TCP vs UDP 🎯
TCP: Reliable, ordered, connection-oriented
UDP: Fast, connectionless, no guarantees

## HTTP/HTTPS 🌐
Request-response protocol for web

## DNS 📍
Translates domain names to IP addresses

## DHCP 🔄
Automatically assigns IP addresses`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 645,
    downvotes: 17,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['protocols', 'tcp', 'udp', 'http']
  },
  {
    id: 'net-note-3',
    title: '🛠️ Network Troubleshooting',
    content: `# Troubleshooting Guide

## Essential Commands 💻
\`\`\`bash
# Test connectivity
ping google.com

# Trace route
traceroute google.com

# DNS lookup
nslookup google.com

# Network stats
netstat -an

# IP configuration
ipconfig / ifconfig
\`\`\`

## Common Issues 🔧
- No internet connection
- Slow network
- DNS problems
- IP conflicts
- Firewall blocking`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '13 min',
    tags: ['troubleshooting', 'networking', 'commands']
  },
  {
    id: 'net-note-4',
    title: '🔐 Network Security Basics',
    content: `# Network Security

## Firewalls 🛡️
Filter incoming/outgoing traffic

## VPN 🔒
Secure remote access

## SSL/TLS 🔐
Encrypt data in transit

## Best Practices ✅
- Use strong passwords
- Enable encryption
- Regular updates
- Monitor traffic
- Segment networks`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 589,
    downvotes: 16,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['security', 'firewall', 'vpn']
  },
  {
    id: 'net-note-5',
    title: '☁️ Cloud Networking',
    content: `# Cloud Networking

## VPC (Virtual Private Cloud) 🌐
Isolated network in cloud

## Load Balancers ⚖️
Distribute traffic across servers

## CDN 🚀
Content delivery network for speed

## Cloud Providers 📊
- AWS VPC
- Azure Virtual Network
- Google Cloud VPC`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 623,
    downvotes: 17,
    created_at: '2024-01-16',
    difficulty: 'advanced',
    readTime: '16 min',
    tags: ['cloud', 'vpc', 'aws', 'azure']
  },
  {
    id: 'net-note-6',
    title: '📡 Wireless Networking',
    content: `# Wireless Networks

## WiFi Standards 📶
- 802.11n (WiFi 4)
- 802.11ac (WiFi 5)
- 802.11ax (WiFi 6)

## Security 🔒
- WPA3 (recommended)
- WPA2
- Avoid WEP

## Best Practices ✅
- Strong passwords
- Hide SSID (optional)
- MAC filtering
- Guest networks
- Regular firmware updates`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 556,
    downvotes: 15,
    created_at: '2024-01-15',
    difficulty: 'beginner',
    readTime: '11 min',
    tags: ['wireless', 'wifi', 'security']
  },
  {
    id: 'net-lab-1',
    title: '🧪 Build a Network Scanner',
    content: `# Network Scanner Lab

## What You'll Build 🔍
Tool to scan and map network devices!

## Features
- IP range scanning
- Port scanning
- Service detection
- OS fingerprinting
- Network mapping`,
    type: 'labs',
    topic: 'Networking',
    status: 'approved',
    upvotes: 634,
    downvotes: 17,
    created_at: '2024-01-14',
    difficulty: 'intermediate',
    readTime: '40 min',
    tags: ['scanner', 'nmap', 'project']
  },
  {
    id: 'net-lab-2',
    title: '🧪 Setup Home Lab Network',
    content: `# Home Lab Setup

## What You'll Build 🏠
Complete home lab with VMs and networking!

## Components
- Virtual machines
- Virtual switches
- Subnets
- Firewall rules
- DNS server`,
    type: 'labs',
    topic: 'Networking',
    status: 'approved',
    upvotes: 578,
    downvotes: 16,
    created_at: '2024-01-13',
    difficulty: 'intermediate',
    readTime: '50 min',
    tags: ['homelab', 'virtualization', 'networking']
  },
  {
    id: 'net-lab-3',
    title: '🧪 Configure VPN Server',
    content: `# VPN Server Lab

## What You'll Build 🔒
Secure VPN server for remote access!

## Tech Stack
- OpenVPN or WireGuard
- Linux server
- Certificate management
- Client configuration`,
    type: 'labs',
    topic: 'Networking',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2024-01-12',
    difficulty: 'advanced',
    readTime: '45 min',
    tags: ['vpn', 'security', 'server']
  },
  {
    id: 'net-lab-4',
    title: '🧪 Network Traffic Analysis',
    content: `# Traffic Analysis Lab

## What You'll Build 📊
Analyze network traffic with Wireshark!

## Skills
- Packet capture
- Protocol analysis
- Filter expressions
- Traffic patterns
- Anomaly detection`,
    type: 'labs',
    topic: 'Networking',
    status: 'approved',
    upvotes: 589,
    downvotes: 15,
    created_at: '2024-01-11',
    difficulty: 'intermediate',
    readTime: '35 min',
    tags: ['wireshark', 'analysis', 'packets']
  },
  {
    id: 'net-lab-5',
    title: '🧪 DNS Server Setup',
    content: `# DNS Server Lab

## What You'll Build 📍
Local DNS server with custom domains!

## Features
- Domain resolution
- DNS caching
- Custom records
- Zone configuration`,
    type: 'labs',
    topic: 'Networking',
    status: 'approved',
    upvotes: 545,
    downvotes: 14,
    created_at: '2024-01-10',
    difficulty: 'intermediate',
    readTime: '38 min',
    tags: ['dns', 'server', 'networking']
  },
  {
    id: 'net-quiz-1',
    title: '📝 Networking Fundamentals Quiz',
    content: `Test your knowledge of OSI model, TCP/IP, and protocols.`,
    type: 'quizzes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-09',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['networking', 'quiz', 'fundamentals']
  },
  {
    id: 'net-quiz-2',
    title: '📝 Network Protocols Quiz',
    content: `Quiz on TCP, UDP, HTTP, DNS, and other protocols.`,
    type: 'quizzes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 423,
    downvotes: 11,
    created_at: '2024-01-08',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['protocols', 'quiz', 'networking']
  },
  {
    id: 'net-quiz-3',
    title: '📝 Subnetting Challenge',
    content: `Test your subnetting and IP addressing skills.`,
    type: 'quizzes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 398,
    downvotes: 10,
    created_at: '2024-01-07',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['subnetting', 'ip', 'quiz']
  },
  {
    id: 'net-quiz-4',
    title: '📝 Network Security Quiz',
    content: `Quiz on firewalls, VPNs, and network security.`,
    type: 'quizzes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 467,
    downvotes: 12,
    created_at: '2024-01-06',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['security', 'quiz', 'networking']
  },
  {
    id: 'net-quiz-5',
    title: '📝 Troubleshooting Quiz',
    content: `Test your network troubleshooting skills.`,
    type: 'quizzes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 412,
    downvotes: 11,
    created_at: '2024-01-05',
    difficulty: 'advanced',
    readTime: '14 min',
    tags: ['troubleshooting', 'quiz', 'networking']
  },
  {
    id: 'net-game-1',
    title: '🎮 OSI Layer Matcher',
    content: `Match protocols and devices to correct OSI layers!`,
    type: 'games',
    topic: 'Networking',
    status: 'approved',
    upvotes: 489,
    downvotes: 13,
    created_at: '2024-01-04',
    difficulty: 'beginner',
    readTime: '8 min',
    tags: ['osi', 'game', 'learning']
  },
  {
    id: 'net-game-2',
    title: '🎮 Subnet Calculator Challenge',
    content: `Calculate subnets faster than your opponents!`,
    type: 'games',
    topic: 'Networking',
    status: 'approved',
    upvotes: 456,
    downvotes: 12,
    created_at: '2024-01-03',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['subnetting', 'game', 'ip']
  },
  {
    id: 'net-game-3',
    title: '🎮 Network Troubleshooter',
    content: `Diagnose and fix network issues in simulated scenarios!`,
    type: 'games',
    topic: 'Networking',
    status: 'approved',
    upvotes: 512,
    downvotes: 14,
    created_at: '2024-01-02',
    difficulty: 'intermediate',
    readTime: '20 min',
    tags: ['troubleshooting', 'game', 'networking']
  },
  {
    id: 'net-game-4',
    title: '🎮 Protocol Detective',
    content: `Identify protocols from packet captures!`,
    type: 'games',
    topic: 'Networking',
    status: 'approved',
    upvotes: 478,
    downvotes: 13,
    created_at: '2024-01-01',
    difficulty: 'advanced',
    readTime: '18 min',
    tags: ['protocols', 'game', 'packets']
  },
  {
    id: 'net-game-5',
    title: '🎮 Network Builder',
    content: `Design and build networks to meet requirements!`,
    type: 'games',
    topic: 'Networking',
    status: 'approved',
    upvotes: 534,
    downvotes: 14,
    created_at: '2023-12-31',
    difficulty: 'intermediate',
    readTime: '22 min',
    tags: ['design', 'game', 'networking']
  },
  {
    id: 'net-pres-1',
    title: '📊 Networking Career Roadmap',
    content: `Path from beginner to network engineer.`,
    type: 'presentations',
    topic: 'Networking',
    status: 'approved',
    upvotes: 623,
    downvotes: 17,
    created_at: '2023-12-30',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['career', 'roadmap', 'networking']
  },
  {
    id: 'net-pres-2',
    title: '📊 Network Certifications Guide',
    content: `CCNA, Network+, and other certifications explained.`,
    type: 'presentations',
    topic: 'Networking',
    status: 'approved',
    upvotes: 589,
    downvotes: 16,
    created_at: '2023-12-29',
    difficulty: 'beginner',
    readTime: '14 min',
    tags: ['certifications', 'career', 'networking']
  },
  {
    id: 'net-pres-3',
    title: '📊 Network Topologies Explained',
    content: `Star, mesh, ring, and hybrid topologies.`,
    type: 'presentations',
    topic: 'Networking',
    status: 'approved',
    upvotes: 556,
    downvotes: 15,
    created_at: '2023-12-28',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['topologies', 'networking', 'design']
  },
  {
    id: 'net-pres-4',
    title: '📊 Cloud Networking Architecture',
    content: `VPC, subnets, and cloud network design.`,
    type: 'presentations',
    topic: 'Networking',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2023-12-27',
    difficulty: 'advanced',
    readTime: '16 min',
    tags: ['cloud', 'architecture', 'networking']
  },
  {
    id: 'net-pres-5',
    title: '📊 5G and Future Networks',
    content: `Next generation networking technologies.`,
    type: 'presentations',
    topic: 'Networking',
    status: 'approved',
    upvotes: 578,
    downvotes: 15,
    created_at: '2023-12-26',
    difficulty: 'advanced',
    readTime: '15 min',
    tags: ['5g', 'future', 'networking']
  },
];

export default networkingResources;
