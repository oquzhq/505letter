from django.views.generic import TemplateView
from rest_framework import generics
from .models import Film, ContactMessage
from .serializers import FilmSerializer, ContactMessageSerializer

class FilmList(generics.ListAPIView):
    queryset = Film.objects.all()
    serializer_class = FilmSerializer

class IndexView(TemplateView):
    template_name = 'index.html'
class ContactView(TemplateView):
    template_name = 'contact.html'

class LatestView(TemplateView):
    template_name = 'latest.html'

class MovieView(TemplateView):
    template_name = 'movie.html'

class PopularView(TemplateView):
    template_name = 'popular.html'

class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
