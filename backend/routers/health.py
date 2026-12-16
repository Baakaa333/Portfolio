"""Lightweight readiness and uptime telemetry router for deployment monitors."""
from datetime import datetime, timezone
import time
from fastapi import APIRouter

router = APIRouter()
_BOOT_MONOTONIC = time.monotonic()


def get_uptime_seconds() -> int:
    return max(0, int(time.monotonic() - _BOOT_MONOTONIC))


@router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "portfolio-api",
        "uptime_seconds": get_uptime_seconds(),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }