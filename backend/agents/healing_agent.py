def self_heal(issue):

    if issue == "Database Connection Timeout":

        return {
            "action":
            "Restart Database Pool"
        }

    return {
        "action":
        "No Action Needed"
    }