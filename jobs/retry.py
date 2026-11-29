from flags import is_feature_enabled


def retry_failed_charges(charges):
    if not is_feature_enabled("payments_retry"):
        return []
    return [c for c in charges if c.failed]
