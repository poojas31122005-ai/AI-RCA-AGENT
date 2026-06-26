def find_root_cause(logs):

    if "Database" in logs:
        return "Database Connection Timeout"

    if "CPU" in logs:
        return "High CPU Usage"

    return "Unknown Root Cause"