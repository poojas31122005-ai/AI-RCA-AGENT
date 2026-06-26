from datetime import datetime

def generate_report(
    root_cause,
    recommendation
):

    return {
        "incident_id": "INC-101",
        "timestamp": str(datetime.now()),
        "root_cause": root_cause,
        "recommendation": recommendation
    }