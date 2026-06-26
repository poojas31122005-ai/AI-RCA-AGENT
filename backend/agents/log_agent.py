def analyze_logs(logs):

    logs = logs.lower()

    # Database Issues
    if "database" in logs or "timeout" in logs:

        return {
            "root_cause": "Database Connection Timeout",
            "severity": "High",
            "recommendation": "Restart Database Pool and Check Connections"
        }

    # CPU Issues
    elif "cpu" in logs:

        return {
            "root_cause": "High CPU Usage",
            "severity": "Critical",
            "recommendation": "Scale Service or Optimize Queries"
        }

    # Memory Issues
    elif "memory" in logs:

        return {
            "root_cause": "Memory Leak Detected",
            "severity": "Critical",
            "recommendation": "Restart Service and Analyze Memory Consumption"
        }

    # API Issues
    elif "api" in logs:

        return {
            "root_cause": "API Failure",
            "severity": "High",
            "recommendation": "Check API Endpoint and Retry Requests"
        }

    # Network Issues
    elif "network" in logs:

        return {
            "root_cause": "Network Connectivity Issue",
            "severity": "Medium",
            "recommendation": "Check Firewall and Network Configuration"
        }

    # Default
    else:

        return {
            "root_cause": "Unknown Issue",
            "severity": "Medium",
            "recommendation": "Manual Investigation Required"
        }