def predict_failure(cpu):

    if cpu > 90:
        return {
            "status": "critical",
            "prediction":
            "Server crash possible in 20 minutes"
        }

    return {
        "status": "healthy"
    }