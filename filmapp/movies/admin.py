from django.contrib import admin
from .models import Film, ContactMessage

class FilmAdmin(admin.ModelAdmin):
    list_display = ('title', 'genre', 'rating')

class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at')

admin.site.register(Film, FilmAdmin)
admin.site.register(ContactMessage, ContactMessageAdmin)
