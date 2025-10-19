
import { PlanData } from '../types';

export const planData: PlanData = {
  "bootcamp_template": [
    {
      "day": 1,
      "title": "Networking Fundamentals",
      "focus": "TCP/IP, OSI Model, Protocols, Wireshark",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Watch Professor Messer Network+ videos on TCP/IP basics, IP addressing", "actions": ["Take notes on TCP 3-way handshake", "Create IP addressing cheat sheet"], "tools_needed": [] },
        { "hour": 2, "activity": "OSI model deep dive, understand each layer", "actions": ["Create flashcards for all 7 layers", "Map real protocols to each layer"], "tools_needed": [] },
        { "hour": 3, "activity": "DNS, DHCP, HTTP/HTTPS protocols in detail", "actions": ["Use nslookup and dig commands", "Compare HTTP vs HTTPS traffic"], "tools_needed": ["Terminal", "nslookup", "dig"] },
        { "hour": 4, "activity": "Install Wireshark, capture and analyze HTTP traffic", "actions": ["Visit http://example.com", "Capture packets", "Analyze HTTP request/response"], "tools_needed": ["Wireshark"] },
        { "hour": 5, "activity": "Analyze DNS queries, TLS handshakes in Wireshark", "actions": ["Capture HTTPS traffic", "Identify TLS handshake packets", "Use Follow TCP Stream"], "tools_needed": ["Wireshark"] },
        { "hour": 6, "activity": "TryHackMe Pre-Security - Network Fundamentals rooms", "actions": ["Complete all networking rooms", "Get completion certificate"], "tools_needed": ["TryHackMe account"] }
      ],
      "deliverables": ["Comprehensive networking notes with diagrams", "Wireshark PCAP files (HTTP, DNS, TLS)", "TryHackMe completion certificate"],
      "resources": ["Professor Messer Network+ (YouTube)", "TryHackMe.com (free account)", "Wireshark.org (download)"]
    },
    {
      "day": 2,
      "title": "Linux Mastery & Command Line",
      "focus": "Linux commands, permissions, bash scripting, OverTheWire",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Set up Ubuntu VM in VirtualBox, basic navigation", "actions": ["Install VirtualBox", "Download Ubuntu 22.04 ISO", "Create VM with 4GB RAM"], "tools_needed": ["VirtualBox", "Ubuntu ISO"] },
        { "hour": 2, "activity": "File operations, permissions (chmod, chown)", "actions": ["Practice ls, cd, mkdir, cp, mv, rm", "Change file permissions", "Understand rwx notation"], "tools_needed": ["Ubuntu VM"] },
        { "hour": 3, "activity": "Text manipulation (grep, sed, awk, find)", "actions": ["Search files with grep", "Use piping and redirection", "Find files by name/type"], "tools_needed": ["Ubuntu VM"] },
        { "hour": 4, "activity": "OverTheWire Bandit levels 0-10", "actions": ["SSH to bandit.labs.overthewire.org", "Solve first 10 levels", "Document solutions"], "tools_needed": ["Terminal", "SSH"] },
        { "hour": 5, "activity": "Bash scripting basics: variables, loops, conditionals", "actions": ["Write file backup script", "Create automated tasks", "Test scripts"], "tools_needed": ["Ubuntu VM", "Text editor"] },
        { "hour": 6, "activity": "Windows cmd and PowerShell basics, comparison", "actions": ["Learn Windows equivalents", "Document 20 command comparisons"], "tools_needed": ["Windows machine"] }
      ],
      "deliverables": ["Ubuntu VM fully configured", "OverTheWire Bandit levels 0-10 completed", "3 working bash scripts on GitHub"],
      "resources": ["Linux Journey (linuxjourney.com)", "OverTheWire.org/wargames/bandit", "Ubuntu.com (download)"]
    },
    {
      "day": 3,
      "title": "Core Security Concepts",
      "focus": "CIA Triad, Threats, OWASP Top 10, Encryption",
      "hourly_breakdown": [
        { "hour": 1, "activity": "CIA Triad, AAA (Authentication, Authorization, Accounting)", "actions": ["Study each component with examples", "Real-world violations of CIA"], "tools_needed": [] },
        { "hour": 2, "activity": "Malware types: viruses, trojans, ransomware, spyware", "actions": ["Create threat matrix", "Study recent attacks"], "tools_needed": [] },
        { "hour": 3, "activity": "OWASP Top 10 2021 - overview of all 10 vulnerabilities", "actions": ["Visit owasp.org", "Create OWASP Top 10 cheat sheet with examples"], "tools_needed": [] },
        { "hour": 4, "activity": "Encryption basics: symmetric vs asymmetric, hashing", "actions": ["Use OpenSSL to encrypt/decrypt", "Compare AES vs RSA"], "tools_needed": ["OpenSSL"] },
        { "hour": 5, "activity": "Firewalls, IDS/IPS, VPNs - theory and use cases", "actions": ["Draw network security diagram", "Understand prevention vs detection"], "tools_needed": [] },
        { "hour": 6, "activity": "Cybrary Intro to InfoSec course completion", "actions": ["Watch all modules", "Take quizzes", "Get certificate"], "tools_needed": ["Cybrary account"] }
      ],
      "deliverables": ["Complete security fundamentals study notes", "OWASP Top 10 detailed cheat sheet", "Cybrary completion certificate"],
      "resources": ["OWASP.org", "Cybrary.it (free account)", "OpenSSL documentation"]
    },
    {
      "day": 4,
      "title": "Python Programming for Security",
      "focus": "Python basics, socket programming, security tools",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Python basics: variables, data types, operators", "actions": ["Install Python 3.10+", "Write 10 simple programs", "Practice on w3schools"], "tools_needed": ["Python", "pip"] },
        { "hour": 2, "activity": "Control structures: if/else, loops (for, while)", "actions": ["Solve Python exercises", "Learn list comprehensions"], "tools_needed": ["Python"] },
        { "hour": 3, "activity": "Functions, modules, file handling, exception handling", "actions": ["Define functions with parameters", "Read/write files", "Handle errors"], "tools_needed": ["Python"] },
        { "hour": 4, "activity": "Socket programming basics, HTTP requests with requests library", "actions": ["Install requests library", "Fetch webpage HTML", "Parse responses"], "tools_needed": ["Python", "requests library"] },
        { "hour": 5, "activity": "Build simple port scanner using socket library", "actions": ["Scan ports 21, 22, 80, 443", "Add threading", "Handle timeouts"], "tools_needed": ["Python", "socket library"] },
        { "hour": 6, "activity": "Build password strength checker with regex", "actions": ["Check length, complexity, patterns", "Assign strength score", "Test 100 passwords"], "tools_needed": ["Python", "re module"] }
      ],
      "deliverables": ["Port scanner script on GitHub", "Password strength checker on GitHub", "Both with documentation and README"],
      "resources": ["Automate the Boring Stuff with Python (free book)", "Python.org documentation", "Real Python tutorials"]
    },
    {
      "day": 5,
      "title": "Hands-On TryHackMe Practice",
      "focus": "Offensive Security, OWASP Top 10 practical exploitation",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Complete TryHackMe Intro to Offensive Security path", "actions": ["Learn ethical hacking methodology", "Understand legal boundaries"], "tools_needed": ["TryHackMe account"] },
        { "hour": 2, "activity": "TryHackMe OWASP Top 10 - A01 Broken Access Control", "actions": ["Exploit IDOR vulnerabilities", "Practice horizontal/vertical escalation"], "tools_needed": ["TryHackMe"] },
        { "hour": 3, "activity": "TryHackMe OWASP Top 10 - A02 Cryptographic Failures", "actions": ["Find exposed keys", "Decrypt weak ciphers"], "tools_needed": ["TryHackMe"] },
        { "hour": 4, "activity": "TryHackMe OWASP Top 10 - A03 Injection (SQLi, XSS basics)", "actions": ["SQL Injection with ' OR 1=1--", "XSS with <script>alert(1)</script>"], "tools_needed": ["TryHackMe"] },
        { "hour": 5, "activity": "TryHackMe beginner rooms: Vulnversity, Basic Pentesting", "actions": ["Complete enumeration", "Exploitation", "Get flags"], "tools_needed": ["TryHackMe"] },
        { "hour": 6, "activity": "Document findings, take screenshots, write notes", "actions": ["Organize findings", "Create writeups for each room"], "tools_needed": ["Note-taking app"] }
      ],
      "deliverables": ["5+ TryHackMe rooms completed", "Detailed writeups with screenshots", "OWASP Top 10 practical exploitation notes"],
      "resources": ["TryHackMe.com", "OWASP Top 10 path", "Offensive Security path"]
    },
    {
      "day": 6,
      "title": "CTF Practice & Tools",
      "focus": "Nmap, CTF challenges, writeup practice",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Learn Nmap basics: scan types, port scanning, service detection", "actions": ["Install Nmap", "Learn -sS, -sT, -sU, -sV flags", "Practice on local VM"], "tools_needed": ["Nmap"] },
        { "hour": 2, "activity": "Practice Nmap on local VMs, understand output", "actions": ["Run 10 different NSE scripts", "Interpret scan results"], "tools_needed": ["Nmap", "VM"] },
        { "hour": 3, "activity": "PicoCTF beginner challenges: Web Exploitation", "actions": ["Create PicoCTF account", "Solve GET aHEAD, Cookies, Insp3ct0r"], "tools_needed": ["PicoCTF account", "Browser DevTools"] },
        { "hour": 4, "activity": "PicoCTF: Cryptography and Forensics challenges", "actions": ["Caesar cipher", "Base64 encoding", "File analysis with strings/exiftool"], "tools_needed": ["PicoCTF", "CyberChef"] },
        { "hour": 5, "activity": "TryHackMe CTF rooms: Mr Robot CTF, Brooklyn Nine Nine", "actions": ["Multi-stage hacking", "Privilege escalation", "Complete at least one"], "tools_needed": ["TryHackMe"] },
        { "hour": 6, "activity": "Write CTF writeups, document methodologies", "actions": ["Include challenge, approach, tools, solution, lessons", "Publish on GitHub"], "tools_needed": ["GitHub"] }
      ],
      "deliverables": ["5+ CTF challenges solved", "Professional writeups on GitHub", "Nmap scan reports documented"],
      "resources": ["PicoCTF.org", "TryHackMe CTF rooms", "Nmap documentation"]
    },
    {
      "day": 7,
      "title": "Review & Portfolio Launch",
      "focus": "Consolidation, GitHub setup, first project polish",
      "hourly_breakdown": [
        { "hour": 1, "activity": "Review all notes from Days 1-6, create summary mind map", "actions": ["Connect concepts: Networking → Linux → Security → Python", "Identify gaps"], "tools_needed": ["Draw.io or Obsidian"] },
        { "hour": 2, "activity": "Set up GitHub portfolio: README, project structure", "actions": ["Create GitHub account", "Professional profile README", "Repository structure"], "tools_needed": ["GitHub account"] },
        { "hour": 3, "activity": "Build Password Strength Analyzer: design and coding", "actions": ["Add dictionary checking", "Keyboard pattern detection", "Entropy calculation"], "tools_needed": ["Python", "VS Code"] },
        { "hour": 4, "activity": "Complete Password Strength Analyzer: testing and documentation", "actions": ["Test with 100 passwords", "Add colorized output", "Handle edge cases"], "tools_needed": ["Python"] },
        { "hour": 5, "activity": "Write comprehensive README with features, usage, screenshots", "actions": ["Description, installation, usage examples", "Record demo video"], "tools_needed": ["OBS Studio or Loom"] },
        { "hour": 6, "activity": "Plan next 4 months, set weekly goals, schedule study time", "actions": ["Set up calendar", "Join Discord/Reddit communities", "Weekly milestones"], "tools_needed": ["Calendar app"] }
      ],
      "deliverables": ["GitHub portfolio live with professional README", "First polished project with documentation", "4-month detailed study calendar"],
      "resources": ["GitHub.com", "Draw.io", "Obsidian.md"]
    }
  ],
  "tools_checklist": [
    {"category": "Reconnaissance", "name": "Amass", "purpose": "Subdomain enumeration", "install": "go install -v github.com/OWASP/Amass/v3/...", "free": true},
    {"category": "Reconnaissance", "name": "Sublist3r", "purpose": "Fast subdomain enumeration", "install": "apt install sublist3r", "free": true},
    {"category": "Reconnaissance", "name": "assetfinder", "purpose": "Subdomain finder", "install": "go install github.com/tomnomnom/assetfinder", "free": true},
    {"category": "Reconnaissance", "name": "waybackurls", "purpose": "Archive URL discovery", "install": "go install github.com/tomnomnom/waybackurls", "free": true},
    {"category": "Scanning", "name": "Nmap", "purpose": "Port scanning, service detection", "install": "apt install nmap", "free": true},
    {"category": "Scanning", "name": "masscan", "purpose": "Fast port scanning", "install": "apt install masscan", "free": true},
    {"category": "Scanning", "name": "rustscan", "purpose": "Blazing fast port scanner", "install": "cargo install rustscan", "free": true},
    {"category": "Exploitation", "name": "Burp Suite", "purpose": "Web app testing", "install": "Download from portswigger.net", "free": "Community Edition"},
    {"category": "Exploitation", "name": "OWASP ZAP", "purpose": "Free web app scanner", "install": "apt install zaproxy", "free": true},
    {"category": "Exploitation", "name": "sqlmap", "purpose": "Automated SQL injection", "install": "apt install sqlmap", "free": true},
    {"category": "Exploitation", "name": "XSStrike", "purpose": "XSS exploitation", "install": "pip3 install xsstrike", "free": true},
    {"category": "Web Testing", "name": "ffuf", "purpose": "Fuzzing directories/parameters", "install": "go install github.com/ffuf/ffuf", "free": true},
    {"category": "Web Testing", "name": "gobuster", "purpose": "Directory brute-forcing", "install": "apt install gobuster", "free": true},
    {"category": "Web Testing", "name": "Nikto", "purpose": "Web server scanner", "install": "apt install nikto", "free": true},
    {"category": "Network Analysis", "name": "Wireshark", "purpose": "Packet capture and analysis", "install": "apt install wireshark", "free": true},
    {"category": "Network Analysis", "name": "tcpdump", "purpose": "Command-line packet analyzer", "install": "apt install tcpdump", "free": true},
    {"category": "Scripting", "name": "Python", "purpose": "Automation scripting", "install": "apt install python3 python3-pip", "free": true},
    {"category": "Scripting", "name": "Bash", "purpose": "Shell scripting", "install": "Already installed on Linux", "free": true},
    {"category": "Reporting", "name": "CherryTree", "purpose": "Note-taking with hierarchy", "install": "Download from giuspen.net", "free": true},
    {"category": "Reporting", "name": "Obsidian", "purpose": "Markdown note-taking", "install": "obsidian.md", "free": true}
  ],
  "portswigger_path": [
    {"topic": "SQL Injection", "apprentice_labs": 15, "practitioner_labs": 9, "expert_labs": 3, "bug_bounty_relevance": "Very High", "priority": 1},
    {"topic": "Cross-Site Scripting (XSS)", "apprentice_labs": 12, "practitioner_labs": 18, "expert_labs": 8, "bug_bounty_relevance": "Very High", "priority": 1},
    {"topic": "CSRF", "apprentice_labs": 8, "practitioner_labs": 6, "expert_labs": 2, "bug_bounty_relevance": "High", "priority": 2},
    {"topic": "SSRF", "apprentice_labs": 5, "practitioner_labs": 4, "expert_labs": 2, "bug_bounty_relevance": "Very High", "priority": 1},
    {"topic": "Access Control", "apprentice_labs": 13, "practitioner_labs": 9, "expert_labs": 4, "bug_bounty_relevance": "Very High", "priority": 1},
    {"topic": "Authentication", "apprentice_labs": 14, "practitioner_labs": 9, "expert_labs": 5, "bug_bounty_relevance": "Very High", "priority": 1},
    {"topic": "Business Logic", "apprentice_labs": 11, "practitioner_labs": 8, "expert_labs": 3, "bug_bounty_relevance": "Very High", "priority": 1}
  ],
  "bug_bounty_platforms": [
    {"platform": "HackerOne", "best_for": "Beginners & Pros", "programs": "2000+", "avg_payout": "$2,000-$5,000", "beginner_friendly": true, "public_programs": "Many"},
    {"platform": "Bugcrowd", "best_for": "Intermediates", "programs": "500+", "avg_payout": "$1,500-$4,000", "beginner_friendly": true, "public_programs": "Many"},
    {"platform": "Intigriti", "best_for": "European focus", "programs": "300+", "avg_payout": "$1,000-$3,000", "beginner_friendly": true, "public_programs": "Some"},
    {"platform": "YesWeHack", "best_for": "Education focus", "programs": "200+", "avg_payout": "$1,000-$2,500", "beginner_friendly": true, "public_programs": "Some"},
    {"platform": "Open Bug Bounty", "best_for": "Practice/CVE credits", "programs": "Unlimited", "avg_payout": "$0", "beginner_friendly": true, "public_programs": "All"}
  ],
  "projects": [
    {
      "title": "Password Strength Analyzer",
      "description": "Analyzes password strength using regex, entropy calculation, dictionary checks, keyboard pattern detection",
      "technologies": ["Python", "Regex", "Entropy algorithms"],
      "timeline": "1 week",
      "implementation_steps": [
        "Set up project structure", "Implement length and complexity checks", "Add dictionary word detection (rockyou.txt)", "Detect keyboard patterns (qwerty, 123456)", "Calculate Shannon entropy", "Add colorized terminal output", "Write comprehensive tests", "Create demo video"
      ]
    },
    { "title": "Advanced Network Scanner", "description": "Scans networks for active devices, open ports, service detection, OS fingerprinting", "technologies": ["Python", "Nmap", "socket", "Threading"], "timeline": "1 week" },
    { "title": "Web Vulnerability Scanner", "description": "Scans websites for OWASP Top 10 vulnerabilities (XSS, SQLi, CSRF)", "technologies": ["Python", "Requests", "BeautifulSoup", "Regex"], "timeline": "2 weeks" },
    { "title": "Phishing Email Detector", "description": "ML-based tool to detect phishing emails by analyzing headers, links, content", "technologies": ["Python", "Pandas", "Scikit-learn", "NLP"], "timeline": "2-3 weeks" },
    { "title": "Network IDS", "description": "Monitors network traffic for suspicious activity, generates alerts", "technologies": ["Python", "Scapy", "Wireshark"], "timeline": "3-4 weeks" }
  ],
  "bug_bounty_workflow": {
    "target_selection": { "criteria": ["Programs with <50 hackers", "Private/new programs", "Avoid giants initially"], "tools": ["HackerOne scope pages", "Bugcrowd program lists"] },
    "reconnaissance": { "subdomain_enum": "amass enum -d target.com -o subdomains.txt && subfinder -d target.com >> subdomains.txt", "live_hosts": "cat subdomains.txt | httpx -o live_hosts.txt", "content_discovery": "ffuf -u https://target.com/FUZZ -w wordlist.txt -mc 200,301,302", "js_analysis": "cat live_hosts.txt | waybackurls | grep -E '\\.js$' > js_files.txt && python3 LinkFinder.py -i js_files.txt" },
    "testing_checklist": [
      {"vuln": "XSS", "payload": "<script>alert(document.domain)</script>", "where": "All input fields"},
      {"vuln": "IDOR", "payload": "Change numeric IDs in URLs", "where": "User-specific resources"},
      {"vuln": "Open Redirect", "payload": "?redirect=https://evil.com", "where": "Redirect parameters"},
      {"vuln": "CSRF", "payload": "Remove/modify CSRF tokens", "where": "State-changing requests"},
      {"vuln": "SSRF", "payload": "http://169.254.169.254/latest/meta-data/", "where": "URL parameters"}
    ],
    "report_template": { "title": "[Vulnerability Type] in [Location]", "severity": "[Critical/High/Medium/Low]", "sections": ["Description", "Steps to Reproduce", "Proof of Concept", "Impact", "Remediation"] }
  },
  "interview_prep": {
    "technical_questions": [
      {"q": "Explain SQL Injection and how to prevent it", "topics": ["Input validation", "Parameterized queries", "ORMs"]},
      {"q": "What is XSS? Differentiate reflected, stored, and DOM-based", "topics": ["Output encoding", "CSP", "HTTPOnly cookies"]},
      {"q": "How does CSRF work? What are defenses?", "topics": ["CSRF tokens", "SameSite cookies", "Origin validation"]},
      {"q": "Explain SSRF and real-world impact", "topics": ["Cloud metadata", "Internal services", "Blind SSRF"]},
      {"q": "What is broken access control?", "topics": ["IDOR", "Path traversal", "Privilege escalation"]},
      {"q": "Explain TCP 3-way handshake", "topics": ["SYN", "SYN-ACK", "ACK"]},
      {"q": "How does TLS/SSL work?", "topics": ["Handshake", "Certificate validation", "Encryption"]},
      {"q": "Linux file permissions explained", "topics": ["rwx", "chmod", "SUID/SGID"]},
      {"q": "Symmetric vs asymmetric encryption", "topics": ["Speed vs security", "Key distribution", "Use cases"]},
      {"q": "What is hashing? Difference from encryption?", "topics": ["One-way function", "Collision resistance", "Salting"]}
    ],
    "behavioral_questions": [
      {"q": "Why cybersecurity?", "framework": "STAR", "tips": ["Share genuine interest", "Specific inspiration", "Continuous learning"]},
      {"q": "Describe a challenging project", "framework": "STAR", "tips": ["Pick portfolio project", "Technical challenges", "Quantify results"]},
      {"q": "How do you stay updated?", "framework": "List", "tips": ["Twitter #InfoSec", "HackerOne Hacktivity", "TryHackMe practice", "Conferences"]},
      {"q": "Tell me about a failure", "framework": "STAR", "tips": ["CTF struggle", "What learned", "Growth mindset"]}
    ]
  },
  "motivation_strategies": {
    "progress_tracking": ["Spreadsheet for labs completed", "TryHackMe badge tracking", "GitHub contribution graph", "Bug bounty submission log", "Weekly milestone checklist"],
    "community_engagement": ["TryHackMe Discord", "Reddit r/cybersecurity", "Twitter #InfoSec", "YouTube channels for motivation"],
    "avoiding_burnout": ["Don't skip fundamentals", "Balance learning with building", "Don't compare to experts", "Take breaks", "Celebrate small wins"],
    "weekly_checkpoints": { "week_4": "15+ bash scripts, 4 Python tools, comfortable with Linux", "week_8": "30+ PortSwigger labs, OWASP Top 10 mastered", "week_12": "50+ labs total, 2-3 bug reports submitted", "week_16": "Security+ certified, 25+ applications sent" }
  },
  "resources": {
    "free_courses": [
      {"name": "Google Cybersecurity Professional Certificate", "platform": "Coursera"},
      {"name": "Cybrary Free Courses", "platform": "Cybrary.it"},
      {"name": "EC-Council 24 Free Courses", "platform": "EC-Council"},
      {"name": "AWS Skill Builder", "platform": "AWS"},
      {"name": "Microsoft Learn Security", "platform": "Microsoft"}
    ],
    "youtube_channels": ["Professor Messer (CompTIA certs)", "John Hammond (CTF walkthroughs)", "The Cyber Mentor (ethical hacking)", "NetworkChuck (beginner friendly)", "IppSec (Hack The Box)", "LiveOverflow (technical deep dives)"],
    "practice_platforms": ["TryHackMe (learning paths)", "Hack The Box (machines)", "PortSwigger Web Security Academy (labs)", "OverTheWire (command-line games)", "PicoCTF (beginner CTF)", "CryptoHack (cryptography)"],
    "books": ["The Web Application Hacker's Handbook", "Black Hat Python", "Practical Malware Analysis", "Automate the Boring Stuff with Python"]
  }
};
