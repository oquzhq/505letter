
# 505letter Film Projesi

Django tabanlı film yönetim sistemi.

## Kurulum

### 1. **Sanal Ortam Oluşturun ve Etkinleştirin**
   ```
   python -m venv venv
   .\venv\Scripts\activate
   ```

### 2. **Gereksinimleri Yükleyin**
   ```
   pip install -r filmapp/requirements.txt
   ```

### 3. **Veritabanı Migrasyonlarını Çalıştırın**
   ```
   cd filmapp
   python manage.py migrate
   ```

### 4. **Sunucuyu Başlatın**
   ```
   python manage.py runserver
   ```

## Proje Yapısı

filmapp/
├── filmapp/           # Ana proje ayarları
│   ├── __init__.py
│   ├── settings.py    # Proje ayarları
│   ├── urls.py        # Ana URL yapılandırması
│   └── wsgi.py
│
├── movies/            # Film uygulaması
│   ├── migrations/    # Veritabanı migrasyonları
│   ├── __init__.py
│   ├── admin.py       # Yönetici paneli ayarları
│   ├── models.py      # Veritabanı modelleri
│   ├── serializers.py # API serileştiricileri
│   ├── urls.py        # Uygulama URL'leri
│   └── views.py       # Görünümler
│
├── manage.py          # Django yönetim komutları
└── requirements.txt   # Gereksinimler
