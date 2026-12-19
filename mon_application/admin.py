from django.contrib import admin

from mon_application.models import Categorie, Commune, Etablissement

admin.site.register(Categorie)
admin.site.register(Etablissement)
admin.site.register(Commune)
