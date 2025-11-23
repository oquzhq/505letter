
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


