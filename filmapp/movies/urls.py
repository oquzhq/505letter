from django.urls import path
from .views import FilmList, ContactMessageCreateView

urlpatterns = [
    path('films/', FilmList.as_view(), name='film-list'),
    path('contact/', ContactMessageCreateView.as_view(), name='contact-message-create'),
]
