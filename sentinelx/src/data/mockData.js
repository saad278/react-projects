
export const initialAlerts = [
  {
    id: "ALT-1001",
    title: "Multiple Failed Login Attempts",
    category: "Brute Force",
    source: "185.220.101.45",
    target: "192.168.1.10",
    severity: "Critical",
    time: "10:42:18",
    status: "Open"
  },
  {
    id: "ALT-1002",
    title: "Suspicious Network Traffic",
    category: "Network",
    source: "103.45.67.21",
    target: "192.168.1.25",
    severity: "High",
    time: "10:38:42",
    status: "Open"
  },
  {
    id: "ALT-1003",
    title: "Unauthorized Access Attempt",
    category: "Access Control",
    source: "192.168.1.90",
    target: "Database Server",
    severity: "High",
    time: "10:31:09",
    status: "Investigating"
  },
  {
    id: "ALT-1004",
    title: "Malware Signature Detected",
    category: "Malware",
    source: "192.168.1.55",
    target: "Workstation-04",
    severity: "Critical",
    time: "10:25:30",
    status: "Open"
  },
  {
    id: "ALT-1005",
    title: "Unusual Data Transfer",
    category: "Data Exfiltration",
    source: "192.168.1.32",
    target: "External Network",
    severity: "Medium",
    time: "10:18:12",
    status: "Resolved"
  },
  {
    id: "ALT-1006",
    title: "Port Scanning Activity",
    category: "Reconnaissance",
    source: "45.90.12.80",
    target: "192.168.1.0/24",
    severity: "Medium",
    time: "10:12:50",
    status: "Open"
  },
  {
    id: "ALT-1007",
    title: "Suspicious Privilege Escalation",
    category: "Privilege Abuse",
    source: "192.168.1.44",
    target: "Admin Server",
    severity: "High",
    time: "09:58:33",
    status: "Investigating"
  }
];

export const assets = [
  {
    id: "AST-001",
    name: "Production Web Server",
    type: "Server",
    ip: "192.168.1.10",
    os: "Ubuntu Linux",
    status: "Protected",
    risk: "Low"
  },
  {
    id: "AST-002",
    name: "Main Database",
    type: "Database",
    ip: "192.168.1.25",
    os: "Windows Server",
    status: "Protected",
    risk: "Medium"
  },
  {
    id: "AST-003",
    name: "Employee Workstation",
    type: "Endpoint",
    ip: "192.168.1.55",
    os: "Windows 11",
    status: "At Risk",
    risk: "High"
  },
  {
    id: "AST-004",
    name: "Network Firewall",
    type: "Network",
    ip: "192.168.1.1",
    os: "Firewall OS",
    status: "Protected",
    risk: "Low"
  },
  {
    id: "AST-005",
    name: "Admin Server",
    type: "Server",
    ip: "192.168.1.44",
    os: "Ubuntu Linux",
    status: "Protected",
    risk: "Medium"
  }
];

export const initialIncidents = [
  {
    id: "INC-001",
    title: "Potential Brute Force Attack",
    severity: "Critical",
    assigned: "Alex Morgan",
    status: "Investigating",
    alerts: 4,
    time: "10:42"
  },
  {
    id: "INC-002",
    title: "Suspicious Endpoint Activity",
    severity: "High",
    assigned: "Sarah Wilson",
    status: "Open",
    alerts: 2,
    time: "10:25"
  },
  {
    id: "INC-003",
    title: "Unusual Outbound Traffic",
    severity: "Medium",
    assigned: "James Carter",
    status: "Resolved",
    alerts: 1,
    time: "09:45"
  }
];

export const activityLogs = [
  {
    id: 1,
    action: "Security alert generated",
    details: "Multiple failed login attempts detected",
    user: "Detection Engine",
    time: "10:42:18"
  },
  {
    id: 2,
    action: "Incident assigned",
    details: "INC-001 assigned to Alex Morgan",
    user: "System Admin",
    time: "10:40:05"
  },
  {
    id: 3,
    action: "Asset scanned",
    details: "Production Web Server security scan completed",
    user: "Scanner",
    time: "10:35:22"
  },
  {
    id: 4,
    action: "Alert resolved",
    details: "Unusual data transfer marked as resolved",
    user: "Sarah Wilson",
    time: "10:18:12"
  }
];

export const trafficData = [
  { time: "00:00", incoming: 25, outgoing: 15 },
  { time: "02:00", incoming: 35, outgoing: 22 },
  { time: "04:00", incoming: 28, outgoing: 18 },
  { time: "06:00", incoming: 48, outgoing: 30 },
  { time: "08:00", incoming: 65, outgoing: 42 },
  { time: "10:00", incoming: 90, outgoing: 58 },
  { time: "12:00", incoming: 72, outgoing: 45 },
  { time: "14:00", incoming: 82, outgoing: 52 },
  { time: "16:00", incoming: 55, outgoing: 35 },
  { time: "18:00", incoming: 68, outgoing: 42 },
  { time: "20:00", incoming: 43, outgoing: 27 },
  { time: "22:00", incoming: 30, outgoing: 19 }
];
