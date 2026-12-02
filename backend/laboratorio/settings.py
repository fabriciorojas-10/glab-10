import os

from django.core.management.utils import get_random_secret_key

SECRET_KEY = os.getenv("DJANGO_SECRET_KEY") or get_random_secret_key()
DEBUG = False
ALLOWED_HOSTS = ["127.0.0.1", "localhost"]
ROOT_URLCONF = "laboratorio.urls"

INSTALLED_APPS = ["corsheaders"]
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
]

# Solo el cliente local de la práctica puede leer esta API desde otro origen.
CORS_ALLOWED_ORIGINS = ["http://localhost:3010", "http://127.0.0.1:3010"]
CORS_ALLOW_ALL_ORIGINS = os.getenv("LAB10_CORS_GLOBAL") == "1"
CORS_URLS_REGEX = r"^/api/producto/$"
LANGUAGE_CODE = "es-pe"
TIME_ZONE = "America/Lima"
USE_TZ = True
