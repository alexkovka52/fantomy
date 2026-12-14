import os
import sys
import secrets
from pathlib import Path
from urllib.parse import urlsplit

BASE = Path(__file__).resolve().parents[1]
ROOT_URLCONF = 'core.urls'
TESTING = 'test' in sys.argv
LOCAL = os.getenv('FANTOMY_LOCAL') == '1' or TESTING
DATA_ROOT = Path(os.getenv('FANTOMY_TEST_ROOT',BASE)) if LOCAL else BASE
DEBUG = False
SECRET_KEY = os.getenv('DJANGO_SECRET_KEY') or (secrets.token_urlsafe(48) if LOCAL else '')
ORIGIN = os.getenv('FANTOMY_ORIGIN', 'http://127.0.0.1:8000' if LOCAL else '').rstrip('/')
if not LOCAL and (len(SECRET_KEY) < 50 or not ORIGIN.startswith('https://') or urlsplit(ORIGIN).path):
    raise RuntimeError('Set FANTOMY_ORIGIN and DJANGO_SECRET_KEY')
ALLOWED_HOSTS = [urlsplit(ORIGIN).hostname] + (['localhost', 'testserver'] if LOCAL else [])
INSTALLED_APPS = ['django.contrib.contenttypes', 'django.contrib.auth', 'django.contrib.sessions', 'core']
MIDDLEWARE = ['django.middleware.security.SecurityMiddleware', 'django.contrib.sessions.middleware.SessionMiddleware',
              'django.middleware.common.CommonMiddleware', 'django.middleware.csrf.CsrfViewMiddleware',
              'django.contrib.auth.middleware.AuthenticationMiddleware', 'django.middleware.clickjacking.XFrameOptionsMiddleware']
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
USE_TZ = True
TIME_ZONE='UTC'
DATABASES = {'default': {'ENGINE':'django.db.backends.sqlite3','NAME': DATA_ROOT/'local.sqlite3'} if LOCAL and not (TESTING and os.getenv('FANTOMY_TEST_PG')=='1') else {
    'ENGINE':'django.db.backends.postgresql', 'NAME':os.environ['PGDATABASE'], 'USER':os.environ['PGUSER'],
    'PASSWORD':os.environ['PGPASSWORD'], 'HOST':os.environ['PGHOST'], 'PORT':os.getenv('PGPORT','5432'),
    'OPTIONS':{'sslmode':os.getenv('PGSSLMODE','verify-full')}, 'CONN_MAX_AGE':60, 'CONN_HEALTH_CHECKS':True}}
AUTH_PASSWORD_VALIDATORS = [
    {'NAME':'django.contrib.auth.password_validation.'+name}
    for name in ['UserAttributeSimilarityValidator','CommonPasswordValidator','NumericPasswordValidator']
] + [{'NAME':'django.contrib.auth.password_validation.MinimumLengthValidator','OPTIONS':{'min_length':10}}]
PASSWORD_RESET_TIMEOUT = 1800
SESSION_COOKIE_NAME = 'fantomy'
SESSION_COOKIE_AGE = 1209600
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SECURE = CSRF_COOKIE_SECURE = SECURE_SSL_REDIRECT = not LOCAL
SESSION_COOKIE_SAMESITE = CSRF_COOKIE_SAMESITE = 'Lax'
CSRF_FAILURE_VIEW = 'core.views.csrf_failure'
SECURE_REFERRER_POLICY = 'no-referrer'
SECURE_HSTS_SECONDS = 0 if LOCAL else 31536000
X_FRAME_OPTIONS = 'DENY'
if os.getenv('TRUST_HTTPS_PROXY') == '1':
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO','https')
EMAIL_BACKEND = 'django.core.mail.backends.' + ('filebased.EmailBackend' if LOCAL else 'smtp.EmailBackend')
EMAIL_FILE_PATH = DATA_ROOT/'mail'
DEFAULT_FROM_EMAIL = 'local@localhost' if LOCAL else os.environ['FANTOMY_FROM']
EMAIL_HOST = os.getenv('SMTP_HOST','localhost')
EMAIL_PORT = int(os.getenv('SMTP_PORT','587'))
EMAIL_USE_TLS = True
EMAIL_HOST_USER = os.getenv('SMTP_USER','')
EMAIL_HOST_PASSWORD = os.getenv('SMTP_PASSWORD','')
EMAIL_TIMEOUT = 10
DATA_UPLOAD_MAX_MEMORY_SIZE = 3*1024*1024
